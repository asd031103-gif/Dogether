import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import Select from "../../../components/common/ui/Select";
import { useCategories } from "../../../contexts/todoContext";
import { useEvents } from "../contexts/eventContext";
import styles from "./EventFormModal.module.css";

// event를 받으면 "수정", 안 받으면 date 날짜에 "추가"
export default function EventFormModal({ event, date, onClose }) {
  const { addEvent, updateEvent, deleteEvent } = useEvents();
  const categories = useCategories();
  const isEdit = Boolean(event);

  // "2026-11-25T14:00:00"을 날짜 "2026-11-25"와 시각 "14:00"으로 나눠서 입력칸에 넣는다
  const [title, setTitle] = useState(event?.title ?? "");
  const [isAllDay, setIsAllDay] = useState(event?.isAllDay ?? false);
  const [startDate, setStartDate] = useState(event?.startAt.slice(0, 10) ?? date);
  const [startTime, setStartTime] = useState(event?.startAt.slice(11, 16) ?? "09:00");
  const [endDate, setEndDate] = useState(event?.endAt.slice(0, 10) ?? date);
  const [endTime, setEndTime] = useState(event?.endAt.slice(11, 16) ?? "10:00");
  const [categoryId, setCategoryId] = useState(event?.categoryId ? String(event.categoryId) : "");

  // 입력칸 → 저장할 일시. 종일이면 하루 전체
  const startAt = `${startDate}T${isAllDay ? "00:00" : startTime}:00`;
  const endAt = `${endDate}T${isAllDay ? "23:59" : endTime}:00`;
  // 같은 형식의 글자는 사전 순서가 곧 시간 순서라서 바로 비교할 수 있다
  const isTimeValid = startAt < endAt;

  const categoryOptions = [
    { value: "", label: "선택 안 함" },
    ...categories.map((category) => ({ value: String(category.id), label: category.name })),
  ];

  function handleSubmit(e) {
    e.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막는다
    if (!title.trim() || !isTimeValid) return;

    const eventInput = {
      title: title.trim(),
      startAt,
      endAt,
      isAllDay,
      categoryId: categoryId ? Number(categoryId) : null,
    };

    if (isEdit) updateEvent(event.id, eventInput);
    else addEvent(eventInput);
    onClose();
  }

  function handleDelete() {
    if (!window.confirm(`"${event.title}"을(를) 삭제할까요?`)) return; // 할 일 삭제와 같은 확인창
    deleteEvent(event.id);
    onClose();
  }

  return (
    <Modal isOpen onClose={onClose} title={isEdit ? "일정 수정" : "일정 추가"}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <label className={styles.row}>
            <span className={styles.label}>제목</span>
            <input
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="일정을 입력하세요"
              required
              autoFocus
            />
          </label>

          <label className={styles.row}>
            <span />
            <span className={styles.check}>
              <input type="checkbox" checked={isAllDay} onChange={(e) => setIsAllDay(e.target.checked)} />
              하루 종일
            </span>
          </label>

          <div className={styles.row}>
            <span className={styles.label}>시작</span>
            <div className={styles.dateTime}>
              <input
                type="date"
                className={styles.input}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                aria-label="시작 날짜"
                required
              />
              {!isAllDay && (
                <input
                  type="time"
                  className={styles.input}
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  aria-label="시작 시각"
                  required
                />
              )}
            </div>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>종료</span>
            <div className={styles.dateTime}>
              <input
                type="date"
                className={styles.input}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                aria-label="종료 날짜"
                required
              />
              {!isAllDay && (
                <input
                  type="time"
                  className={styles.input}
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  aria-label="종료 시각"
                  required
                />
              )}
            </div>
          </div>

          {!isTimeValid && (
            <p className={styles.error} role="alert">
              종료는 시작보다 늦어야 해요.
            </p>
          )}

          <label className={styles.row}>
            <span className={styles.label}>카테고리</span>
            <Select options={categoryOptions} value={categoryId} onChange={setCategoryId} />
          </label>
        </div>

        {/* 수정: [삭제][저장] — 닫기는 X·바깥 클릭으로 충분해서 취소 없음 / 추가: [취소][추가] */}
        <div className={styles.actions}>
          {isEdit ? (
            <button type="button" className={`${styles.actionButton} ${styles.delete}`} onClick={handleDelete}>
              삭제
            </button>
          ) : (
            <button type="button" className={`${styles.actionButton} ${styles.cancel}`} onClick={onClose}>
              취소
            </button>
          )}
          <button
            type="submit"
            className={`${styles.actionButton} ${styles.submit}`}
            disabled={!title.trim() || !isTimeValid}
          >
            {isEdit ? "저장" : "추가"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
