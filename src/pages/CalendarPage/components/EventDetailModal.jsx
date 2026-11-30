import Modal from "../../../components/common/ui/Modal";
import { getCategoryStyleKey } from "../../../data/todoData";
import { formatDateWithWeekday } from "../../../utils/date";
import InfoIcon from "../../TodoPage/components/InfoIcon";
import itemStyles from "../../TodoPage/components/TodoItem.module.css";
import styles from "../../TodoPage/components/TodoDetailModal.module.css";

export default function EventDetailModal({ event, categoryName, onClose, onEdit, onDelete }) {
  const timeText = event.isAllDay ? "하루 종일" : `${event.startAt.slice(11, 16)} – ${event.endAt.slice(11, 16)}`;

  return (
    <Modal isOpen onClose={onClose} title={event.title}>
      <dl className={styles.info}>
        <div className={styles.row}>
          <dt><InfoIcon name="date" className={styles.icon} />날짜</dt>
          <dd>
            {formatDateWithWeekday(event.startAt.slice(0, 10))} · {timeText}
          </dd>
        </div>
        <div className={styles.row}>
          <dt><InfoIcon name="category" className={styles.icon} />카테고리</dt>
          <dd>
            <span className={`${itemStyles.category} ${itemStyles[getCategoryStyleKey(event.categoryId)]}`}>
              {categoryName || "기타"}
            </span>
          </dd>
        </div>
        <div className={styles.row}>
          <dt><InfoIcon name="memo" className={styles.icon} />메모</dt>
          <dd className={event.memo ? styles.memo : styles.noMemo}>{event.memo || "메모 없음"}</dd>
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
