import { useGoals } from "../../../contexts/goalContext";
import { priorityLabels, getCategoryStyleKey } from "../../../data/todoData";
import { formatDuration } from "../../../utils/date";
import InfoIcon from "./InfoIcon";
import styles from "./TodoItem.module.css";

function PlayIcon() {
  return (
    <svg className={styles.playIcon} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 4.8c0-.6.6-.9 1.1-.6l4.6 2.9c.5.3.5 1 0 1.3l-4.6 2.9c-.5.3-1.1 0-1.1-.6z" fill="currentColor" />
    </svg>
  );
}

export default function TodoItem({ todo, categoryName, onToggle, onOpen, onStartTimer, isCompact = false }) {
  const shownCategory = categoryName || "기타";
  const { myGoals } = useGoals();
  const linkedGoal = myGoals.find((goal) => goal.id === todo.goalId);
  const duration = formatDuration(todo.allocatedTimeSeconds || 0);
  const timeParts = [
    todo.scheduledTime && { key: "start", title: "시작 시각", icon: <InfoIcon name="clock" className={styles.clockIcon} />, text: todo.scheduledTime },
    !isCompact && duration && { key: "duration", title: "예상 시간", icon: <InfoIcon name="timer" className={styles.clockIcon} />, text: duration },
  ].filter(Boolean);

  const categoryKey = getCategoryStyleKey(todo.categoryId);

  return (
    <li
      className={`${styles.item} ${todo.isCompleted ? styles.completed : ""} ${onStartTimer ? "" : styles.noTimer} ${
        isCompact ? styles.compact : ""
      }`}
      onClick={(e) => {
        if (e.target.closest("input, label, button")) return;
        onOpen();
      }}
    >
      <label className={styles.checkArea}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={todo.isCompleted}
          onChange={() => onToggle(todo.id)}
          aria-label={`${todo.title} 완료`}
        />
      </label>

      <div className={styles.main}>
        <button type="button" className={styles.titleButton} onClick={onOpen}>
          {todo.title}
        </button>
        <span className={`${styles.category} ${styles[categoryKey]}`}>{shownCategory}</span>
        {linkedGoal && (
          <span className={styles.goal} title={`연결 목표: ${linkedGoal.title}`}>
            <InfoIcon name="goal" className={styles.goalIcon} />
            <span className={styles.goalTitle}>{linkedGoal.title}</span>
          </span>
        )}
        {todo.memo && !isCompact && (
          <span className={styles.memoIcon} title={todo.memo} role="img" aria-label="메모 있음">
            <InfoIcon name="memo" className={styles.clockIcon} />
          </span>
        )}
      </div>

      {timeParts.length > 0 && (
        <span className={styles.time}>
          {timeParts.map((part, i) => (
            <span key={part.key} className={styles.timePart} title={part.title}>
              {i > 0 && <span aria-hidden="true">·</span>}
              {part.icon}
              <span>
                <span className={styles.srOnly}>{part.title} </span>
                {part.text}
              </span>
            </span>
          ))}
        </span>
      )}

      {!todo.isCompleted && (
        <span className={`${styles.priority} ${styles[todo.priority]}`}>
          {priorityLabels[todo.priority]}
        </span>
      )}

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
