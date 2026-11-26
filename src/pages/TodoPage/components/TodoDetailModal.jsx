import Modal from "../../../components/common/ui/Modal";
import { useGoals } from "../../../contexts/goalContext";
import { priorityLabels, getCategoryStyleKey } from "../../../data/todoData";
import { formatDateWithWeekday, formatDuration } from "../../../utils/date";
import InfoIcon from "./InfoIcon";
import itemStyles from "./TodoItem.module.css";
import styles from "./TodoDetailModal.module.css";

// 보여주기만 한다. 수정·삭제는 부모(TodoList)가 넘겨준 함수가 처리한다.
export default function TodoDetailModal({
  todo,
  categoryName,
  onClose,
  onEdit,
  onDelete,
}) {
  // 카테고리가 없으면 "기타"로 보여 준다 (저장값 categoryId는 null 그대로)
  const shownCategory = categoryName ?? "기타";
  const { myGoals } = useGoals();
  const linkedGoal = myGoals.find((goal) => goal.id === todo.goalId);
  const fadedClass = todo.isCompleted ? styles.faded : ""; // 완료면 칩·뱃지 흐리게

  const categoryChip = (
    <span
      className={`${itemStyles.category} ${itemStyles[getCategoryStyleKey(todo.categoryId)]} ${fadedClass}`}
    >
      {shownCategory}
    </span>
  );

  return (
    <Modal isOpen onClose={onClose} title={todo.title}>
      {/* 제목 아래 태그 줄: 높음일 때만 "높음" (할 일 줄·필터 "높음만"과 같은 말, D20) */}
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
            {todo.scheduledTime && ` · ${todo.scheduledTime}`} {/* 시작 시각 = "언제"라 날짜와 한 줄 (구글처럼) */}
          </dd>
        </div>
        {/* 예상 시간 = "얼마나" (타이머와 연동) → 폼처럼 따로 줄, 없으면 줄 숨김 */}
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
        {/* 연결 목표: 수량형이면 이 할 일로 채우는 양까지 ("ㅇㅇ · 2권 기여") */}
        {linkedGoal && (
          <div className={styles.row}>
            <dt><InfoIcon name="goal" className={styles.icon} />연결 목표</dt>
            <dd>
              {linkedGoal.title}
              {linkedGoal.type === "quantity" && ` · ${todo.goalAmount ?? 1}${linkedGoal.unit} 기여`}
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
          <dd className={todo.memo ? styles.memo : styles.noMemo}>{todo.memo ?? "메모 없음"}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        {/* [삭제][수정] — 일정 창 [삭제][저장]과 같은 자리·색 (파란 버튼은 항상 오른쪽, D17) */}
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
