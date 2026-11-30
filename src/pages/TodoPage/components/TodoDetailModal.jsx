import Modal from "../../../components/common/ui/Modal";
import { useGoals } from "../../../contexts/goalContext";
import { priorityLabels, getCategoryStyleKey } from "../../../data/todoData";
import { formatDateWithWeekday, formatDuration } from "../../../utils/date";
import InfoIcon from "./InfoIcon";
import itemStyles from "./TodoItem.module.css";
import styles from "./TodoDetailModal.module.css";

export default function TodoDetailModal({
  todo,
  categoryName,
  onClose,
  onEdit,
  onDelete,
}) {
  const shownCategory = categoryName || "기타";
  const { myGoals } = useGoals();
  const linkedGoal = myGoals.find((goal) => goal.id === todo.goalId);
  const fadedClass = todo.isCompleted ? styles.faded : "";

  const categoryChip = (
    <span
      className={`${itemStyles.category} ${itemStyles[getCategoryStyleKey(todo.categoryId)]} ${fadedClass}`}
    >
      {shownCategory}
    </span>
  );

  return (
    <Modal isOpen onClose={onClose} title={todo.title}>
      {todo.priority === "high" && (
        <div className={styles.tags}>
          <span className={`${itemStyles.priority} ${itemStyles.high} ${fadedClass}`}>높음</span>
        </div>
      )}

      <dl className={styles.info}>
        <div className={styles.row}>
          <dt><InfoIcon name="date" className={styles.icon} />날짜</dt>
          <dd>
            {todo.startDate && `${formatDateWithWeekday(todo.startDate)} ~ `}
            {formatDateWithWeekday(todo.dueDate)}
            {todo.scheduledTime && ` · ${todo.scheduledTime}`}
          </dd>
        </div>
        {todo.allocatedTimeSeconds > 0 && (
          <div className={styles.row}>
            <dt><InfoIcon name="timer" className={styles.icon} />예상 시간</dt>
            <dd>{formatDuration(todo.allocatedTimeSeconds)}</dd>
          </div>
        )}
        <div className={styles.row}>
          <dt><InfoIcon name="priority" className={styles.icon} />중요도</dt>
          <dd>
            <span className={`${itemStyles.priority} ${itemStyles[todo.priority]} ${fadedClass}`}>
              {priorityLabels[todo.priority]}
            </span>
          </dd>
        </div>
        <div className={styles.row}>
          <dt><InfoIcon name="category" className={styles.icon} />카테고리</dt>
          <dd>{categoryChip}</dd>
        </div>
        {linkedGoal && (
          <div className={styles.row}>
            <dt><InfoIcon name="goal" className={styles.icon} />연결 목표</dt>
            <dd>
              {linkedGoal.title}
              {linkedGoal.type === "quantity" && ` · ${todo.goalAmount !== undefined ? todo.goalAmount : 1}${linkedGoal.unit} 기여`}
            </dd>
          </div>
        )}
        <div className={styles.row}>
          <dt><InfoIcon name="status" className={styles.icon} />진행 상태</dt>
          <dd className={styles.status}>
            <span className={styles.bar}>
              <span className={styles.fill} style={{ width: todo.isCompleted ? "100%" : "0%" }} />
            </span>
            <span className={styles.statusText}>{todo.isCompleted ? "✓ 완료" : "진행 중"}</span>
          </dd>
        </div>
        <div className={styles.row}>
          <dt><InfoIcon name="memo" className={styles.icon} />메모</dt>
          <dd className={todo.memo ? styles.memo : styles.noMemo}>{todo.memo || "메모 없음"}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <button type="button" className={`${styles.actionButton} ${styles.delete}`} onClick={onDelete}>
          삭제
        </button>
        <button type="button" className={`${styles.actionButton} ${styles.edit}`} onClick={onEdit}>
          수정
        </button>
      </div>
    </Modal>
  );
}
