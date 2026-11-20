import Modal from "../../../components/common/ui/Modal";
import Button from "../../../components/common/ui/Button";
import { priorityLabels } from "../../../data/todoData";
import styles from "./TodoDetailModal.module.css";

// 보여주기만 한다. 수정·삭제는 부모(TodoList)가 넘겨준 함수가 처리한다.
export default function TodoDetailModal({
  todo,
  categoryName,
  onClose,
  onEdit,
  onDelete,
}) {
  return (
    <Modal isOpen onClose={onClose} title={todo.title}>
      <dl className={styles.info}>
        <div className={styles.row}>
          <dt>날짜</dt>
          <dd>
            {todo.dueDate}
            {todo.scheduledTime && ` ${todo.scheduledTime}`}
          </dd>
        </div>
        <div className={styles.row}>
          <dt>중요도</dt>
          <dd>{priorityLabels[todo.priority]}</dd>
        </div>
        <div className={styles.row}>
          <dt>카테고리</dt>
          <dd>{categoryName ?? "없음"}</dd>
        </div>
        <div className={styles.row}>
          <dt>진행 상태</dt>
          <dd>{todo.isCompleted ? "완료" : "진행 중"}</dd>
        </div>
        <div className={styles.row}>
          <dt>메모</dt>
          <dd className={styles.memo}>{todo.memo ?? "없음"}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onDelete}>
          삭제하기
        </Button>
        <Button onClick={onEdit}>수정하기</Button>
      </div>
    </Modal>
  );
}