import { priorityLabels, categoryStyleKeys } from "../../../data/todoData";
import { formatDateWithWeekday } from "../../../utils/date";
import styles from "./TodoItem.module.css";

// "2026-09-25" + "16:00" → "2026.09.25 (금) 16:00" (시간이 없으면 날짜만)
function formatDueDateTime(dueDate, scheduledTime) {
  return `${formatDateWithWeekday(dueDate)}${scheduledTime ? ` ${scheduledTime}` : ""}`;
}

function CalendarIcon() {
  return (
    <svg className={styles.calendarIcon} viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 6.5h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function KebabIcon() {
  return (
    <svg className={styles.kebabIcon} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="4" r="1.6" fill="currentColor" />
      <circle cx="10" cy="10" r="1.6" fill="currentColor" />
      <circle cx="10" cy="16" r="1.6" fill="currentColor" />
    </svg>
  );
}

// 할 일 줄: 체크 · 제목+카테고리 칩 · 날짜·시간 · 중요도 · 더보기
export default function TodoItem({ todo, categoryName, onToggle, onOpen }) {
  // 카테고리가 없으면 "기타"로 보여 준다 (저장값 categoryId는 null 그대로)
  const shownCategory = categoryName ?? "기타";

  return (
    <li className={`${styles.item} ${todo.isCompleted ? styles.completed : ""}`}>
      <label className={styles.checkArea}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={todo.isCompleted}
          onChange={() => onToggle(todo.id)}
          aria-label={`${todo.title} 완료`}
        />
      </label>

      <div className={styles.titleArea}>
        {/* 제목을 누르면 상세 창이 열린다 */}
        <button type="button" className={styles.titleButton} onClick={onOpen}>
          {todo.title}
        </button>
        <span className={`${styles.category} ${styles[categoryStyleKeys[todo.categoryId] ?? "etc"]}`}>
          {shownCategory}
        </span>
      </div>

      <span className={styles.dateTime}>
        <CalendarIcon />
        {formatDueDateTime(todo.dueDate, todo.scheduledTime)}
      </span>

      {/* 완료한 할 일은 중요도를 숨긴다 (팀 확정) */}
      {!todo.isCompleted && (
        <span className={`${styles.priority} ${styles[todo.priority]}`}>
          {priorityLabels[todo.priority]}
        </span>
      )}

      {/* shortcut: 수정·삭제 메뉴 대신 같은 버튼이 있는 상세 창을 연다, 메뉴를 만들면 교체 */}
      <button
        type="button"
        className={styles.moreButton}
        onClick={onOpen}
        aria-label="할 일 더보기"
      >
        <KebabIcon />
      </button>
    </li>
  );
}
