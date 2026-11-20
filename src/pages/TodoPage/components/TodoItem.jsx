import { priorityLabels } from "../../../data/todoData";
import styles from "./TodoItem.module.css";

// 명세: 할 일 줄에는 제목·예정 시각·중요도만. 카테고리는 상세·폼에서.
export default function TodoItem({ todo, onToggle, onOpen }) {
  return (
    <li className={`${styles.item} ${todo.isCompleted ? styles.completed : ""}`}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.isCompleted}
        onChange={() => onToggle(todo.id)}
        aria-label={`${todo.title} 완료`}
      />

      {/* 제목을 누르면 상세 창이 열린다 */}
      <button type="button" className={styles.titleButton} onClick={onOpen}>
        {todo.title}
      </button>

      {todo.scheduledTime && (
        <span className={styles.time}>{todo.scheduledTime}</span>
      )}

      {/* 완료한 할 일은 중요도 뱃지를 숨긴다 (팀 확정) */}
      {!todo.isCompleted && (
        <span className={`${styles.priority} ${styles[todo.priority]}`}>
          {priorityLabels[todo.priority]}
        </span>
      )}
    </li>
  );
}