import { useState } from "react";
import Modal from "../../../components/common/ui/Modal";
import Select from "../../../components/common/ui/Select";
import Button from "../../../components/common/ui/Button";
import { useCategories, useTodos } from "../../../contexts/todoContext";
import { useEvents } from "../contexts/eventContext";
import { nextDay } from "../../../utils/date";
import styles from "./EventFormModal.module.css";

const NEW_CATEGORY = "new"; // 카테고리 선택칸의 "+ 직접 입력" 값 (할 일 추가 창과 같게)
const CATEGORY_NAME_MAX = 10; // 칩이 넘치지 않게


// event를 받으면 "수정", 안 받으면 date 날짜에 "추가"
// kindTabs: 창 맨 위에 그릴 [일정 | 할 일] 탭 (캘린더 머리 ⊕ 추가로 열 때만 넘어온다)
export default function EventFormModal({ event, date, onClose, kindTabs }) {
  const { addEvent, updateEvent } = useEvents();
  const categories = useCategories();
  const { addCategory } = useTodos(); // 카테고리는 할 일과 같은 저장소 (새로 만들면 할 일 창에도 보임)
  const isEdit = Boolean(event);

  // 1차는 하루짜리 일정만 (명세): 날짜 1칸 + 시작·종료 시각
  // "2026-11-25T14:00:00"을 날짜 "2026-11-25"와 시각 "14:00"으로 나눠서 입력칸에 넣는다
  const [title, setTitle] = useState(event?.title ?? "");
  const [isAllDay, setIsAllDay] = useState(event?.isAllDay ?? false);
  const [eventDate, setEventDate] = useState(event?.startAt.slice(0, 10) ?? date);
  // 종일 일정을 열었을 때는 시각이 00:00이라, 종일을 끌 때를 위해 기본 시각을 채워 둔다
  const isTimed = event && !event.isAllDay;
  const [startTime, setStartTime] = useState(isTimed ? event.startAt.slice(11, 16) : "09:00");
  const [endTime, setEndTime] = useState(isTimed ? event.endAt.slice(11, 16) : "10:00");
  const [categoryId, setCategoryId] = useState(event?.categoryId ? String(event.categoryId) : "");
  const [isAddingCategory, setIsAddingCategory] = useState(false); // "+ 직접 입력"을 골랐나
  const [newCategoryName, setNewCategoryName] = useState("");
  const [memo, setMemo] = useState(event?.memo ?? ""); // 할 일 메모와 같은 선택 필드

  // 입력칸 → 저장할 일시. 종일 = 그날 00:00 ~ 다음 날 00:00 (끝은 포함 안 함, 명세 제안)
  const startAt = `${eventDate}T${isAllDay ? "00:00" : startTime}:00`;
  const endAt = isAllDay ? `${nextDay(eventDate)}T00:00:00` : `${eventDate}T${endTime}:00`;
  // 같은 형식의 글자는 사전 순서가 곧 시간 순서라서 바로 비교할 수 있다
  const isTimeValid = startAt < endAt;

  const categoryOptions = [
    { value: "", label: "선택 안 함" },
    ...categories.map((category) => ({ value: String(category.id), label: category.name })),
    { value: NEW_CATEGORY, label: "+ 직접 입력" },
  ];

  function handleCategoryChange(value) {
    if (value === NEW_CATEGORY) {
      setIsAddingCategory(true); // 선택값은 그대로 두고 입력칸만 연다
      return;
    }
    setCategoryId(value);
  }

  // 새 카테고리를 저장하고 바로 그걸 선택한다 (같은 이름이 있으면 그걸 선택)
  function handleAddCategory() {
    const id = addCategory(newCategoryName);
    if (id === null) return; // 빈 이름
    setCategoryId(String(id));
    setNewCategoryName("");
    setIsAddingCategory(false);
  }

  function handleSubmit(e) {
    e.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 것을 막는다
    if (!title.trim() || !isTimeValid) return;

    const eventInput = {
      title: title.trim(),
      startAt,
      endAt,
      isAllDay,
      categoryId: categoryId ? Number(categoryId) : null,
      memo: memo.trim() || undefined, // 비어 있으면 필드 자체를 뺌 (팀 규칙, 할 일 memo와 같게)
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

          {/* 종일이 아니면 같은 날 안에서 시작 ~ 종료 시각 */}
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
                      e.preventDefault(); // 폼 전체가 제출되지 않게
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

          {/* 메모: 장소·준비물 등 (구글 캘린더 "설명"과 같은 자리) */}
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

        {/* [취소][저장]·[취소][추가] — 삭제는 상세 창에서 (할 일 수정 창과 같은 버튼, D17) */}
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
