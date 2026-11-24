import { priorityLabels, categoryStyleKeys } from "../../../data/todoData";
import { formatDuration, formatMonthDay } from "../../../utils/date";
import styles from "./TodoItem.module.css";

function ClockIcon() {
  return (
    <svg className={styles.clockIcon} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className={styles.playIcon} viewBox="0 0 16 16" aria-hidden="true">
      {/* 모서리가 둥근 재생 삼각형, 동그라미 가운데로 보이게 살짝 오른쪽 */}
      <path d="M6 4.8c0-.6.6-.9 1.1-.6l4.6 2.9c.5.3.5 1 0 1.3l-4.6 2.9c-.5.3-1.1 0-1.1-.6z" fill="currentColor" />
    </svg>
  );
}

// 할 일 줄 (1줄, 격자): [체크] 제목 [카테고리] ······ [시간] [중요도] [▶]
// 시간·중요도·▶는 줄마다 같은 오른쪽 열 → 위아래로 세로 정렬
// onStartTimer가 없으면(타이머 화면 안) ▶를 그리지 않는다
export default function TodoItem({ todo, categoryName, onToggle, onOpen, onStartTimer }) {
  // 카테고리가 없으면 "기타"로 보여 준다 (저장값 categoryId는 null 그대로)
  const shownCategory = categoryName ?? "기타";
  // 시각과 예상 시간 중 있는 것만 " · "로 잇는다 → "10:00 · 1시간 30분"
  // "~11월 25일 · 19:00 시작 · 예상 1시간 30분" (뜻을 글자로 붙여서 숫자만 보고 헷갈리지 않게)
  const duration = formatDuration(todo.allocatedTimeSeconds ?? 0);
  const timeText = [
    todo.startDate && `~${formatMonthDay(todo.dueDate, false)}`, // 기간 할 일만 마감일
    todo.scheduledTime && `${todo.scheduledTime} 시작`,
    duration && `예상 ${duration}`,
  ]
    .filter(Boolean)
    .join(" · ");

  const categoryKey = categoryStyleKeys[todo.categoryId] ?? "etc";

  return (
    <li className={`${styles.item} ${todo.isCompleted ? styles.completed : ""} ${onStartTimer ? "" : styles.noTimer}`}>
      <label className={styles.checkArea}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={todo.isCompleted}
          onChange={() => onToggle(todo.id)}
          aria-label={`${todo.title} 완료`}
        />
      </label>

      {/* 왼쪽: 제목(긴 제목은 … 처리) + 카테고리 알약 칩 */}
      <div className={styles.main}>
        {/* 제목을 누르면 상세 창이 열린다 (수정·삭제도 상세 창에서) */}
        <button type="button" className={styles.titleButton} onClick={onOpen}>
          {todo.title}
        </button>
        <span className={`${styles.category} ${styles[categoryKey]}`}>{shownCategory}</span>
      </div>

      {/* 오른쪽 열 1: 시간 (오른쪽 맞춤) */}
      {timeText && (
        <span className={styles.time}>
          <ClockIcon />
          {timeText}
        </span>
      )}

      {/* 오른쪽 열 2: 중요도 글자 (고정 폭). 완료하면 숨기지만 칸은 남아 시간 열이 안 어긋난다 */}
      {!todo.isCompleted && (
        <span className={`${styles.priority} ${styles[todo.priority]}`}>
          {priorityLabels[todo.priority]}
        </span>
      )}

      {/* 오른쪽 열 3: 타이머로 이동 (창호님 동의 2026-11-21). 끝난 할 일에는 없음, 칸은 유지 */}
      {onStartTimer && !todo.isCompleted && (
        <button
          type="button"
          className={styles.timerButton}
          onClick={onStartTimer}
          aria-label={`${todo.title} 타이머 시작`}
        >
          <span className={styles.playCircle}>
            <PlayIcon />
          </span>
        </button>
      )}
    </li>
  );
}
