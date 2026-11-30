import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import Select from "../../../components/common/ui/Select";
import Button from "../../../components/common/ui/Button";
import { useCategories, useTodos } from "../../../contexts/todoContext";
import { useEvents } from "../contexts/eventContext";
import { nextDay } from "../../../utils/date";
import styles from "./EventFormModal.module.css";

const NEW_CATEGORY = "new";
const CATEGORY_NAME_MAX = 10;

export default function EventFormModal({ event, date, onClose, kindTabs }) {
  const { addEvent, updateEvent } = useEvents();
  const categories = useCategories();
  const { addCategory } = useTodos();
  const isEdit = Boolean(event);

  const [title, setTitle] = useState(event ? event.title : "");
  const [isAllDay, setIsAllDay] = useState(Boolean(event && event.isAllDay));
  const [eventDate, setEventDate] = useState(event ? event.startAt.slice(0, 10) : date);
  const isTimed = event && !event.isAllDay;
  const [startTime, setStartTime] = useState(isTimed ? event.startAt.slice(11, 16) : "09:00");
  const [endTime, setEndTime] = useState(isTimed ? event.endAt.slice(11, 16) : "10:00");
  const [categoryId, setCategoryId] = useState(event && event.categoryId ? String(event.categoryId) : "");
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [memo, setMemo] = useState((event && event.memo) || "");

  const startAt = `${eventDate}T${isAllDay ? "00:00" : startTime}:00`;
  const endAt = isAllDay ? `${nextDay(eventDate)}T00:00:00` : `${eventDate}T${endTime}:00`;
  // 종료 시각 확인
  const isTimeValid = startAt < endAt;

  const categoryOptions = [
    { value: "", label: "선택 안 함" },
    ...categories.map((category) => ({ value: String(category.id), label: category.name })),
    { value: NEW_CATEGORY, label: "+ 직접 입력" },
  ];

  function handleCategoryChange(value) {
    if (value === NEW_CATEGORY) {
      setIsAddingCategory(true);
      return;
    }
    setCategoryId(value);
  }

  // 카테고리 직접 추가
  function handleAddCategory() {
    const id = addCategory(newCategoryName);
    if (id === null) return;
    setCategoryId(String(id));
    setNewCategoryName("");
    setIsAddingCategory(false);
  }

  // 저장
  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !isTimeValid) return;

    const eventInput = {
      title: title.trim(),
      startAt,
      endAt,
      isAllDay,
      categoryId: categoryId ? Number(categoryId) : null,
      memo: memo.trim() || undefined,
    };

    if (isEdit) updateEvent(event.id, eventInput);
    else addEvent(eventInput);
    onClose();
  }

  return (
    <Modal isOpen onClose={onClose} title={isEdit ? "일정 수정" : "일정 추가"}>
      <form className={styles.form} onSubmit={handleSubmit}>
        {kindTabs}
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
            <span className={styles.label}>날짜</span>
            <input
              type="date"
              className={styles.input}
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              aria-label="날짜"
              required
            />
          </label>

          <label className={styles.row}>
            <span />
            <span className={styles.check}>
              <input type="checkbox" checked={isAllDay} onChange={(e) => setIsAllDay(e.target.checked)} />
              하루 종일
            </span>
          </label>

          {!isAllDay && (
            <div className={styles.row}>
              <span className={styles.label}>시간</span>
              <div className={styles.dateTime}>
                <input
                  type="time"
                  className={styles.input}
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  aria-label="시작 시각"
                  required
                />
                <span className={styles.tilde} aria-hidden="true">~</span>
                <input
                  type="time"
                  className={styles.input}
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  aria-label="종료 시각"
                  required
                />
              </div>
            </div>
          )}

          {!isTimeValid && (
            <p className={styles.error} role="alert">
              종료 시각은 시작 시각보다 늦어야 해요.
            </p>
          )}

          <label className={styles.row}>
            <span className={styles.label}>카테고리</span>
            <Select options={categoryOptions} value={categoryId} onChange={handleCategoryChange} />
          </label>

          {isAddingCategory && (
            <div className={styles.row}>
              <span aria-hidden="true" />
              <div className={styles.newCategory}>
                <input
                  className={styles.input}
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCategory();
                    }
                  }}
                  maxLength={CATEGORY_NAME_MAX}
                  placeholder={`새 카테고리 (${CATEGORY_NAME_MAX}자 이내)`}
                  aria-label="새 카테고리 이름"
                  autoFocus
                />
                <Button variant="secondary" onClick={handleAddCategory} disabled={!newCategoryName.trim()}>
                  추가
                </Button>
                <Button variant="text" onClick={() => setIsAddingCategory(false)}>
                  취소
                </Button>
              </div>
            </div>
          )}

          <label className={`${styles.row} ${styles.topAligned}`}>
            <span className={styles.label}>메모</span>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              rows={3}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="메모 (선택)"
            />
          </label>
        </div>

        <div className={styles.actions}>
          <button type="button" className={`${styles.actionButton} ${styles.cancel}`} onClick={onClose}>
            취소
          </button>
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
