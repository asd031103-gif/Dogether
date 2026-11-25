import Modal from "../../../components/common/ui/Modal";
import { getCategoryStyleKey } from "../../../data/todoData";
import { formatDateWithWeekday } from "../../../utils/date";
import InfoIcon from "../../TodoPage/components/InfoIcon";
import itemStyles from "../../TodoPage/components/TodoItem.module.css"; // 카테고리 알약 (할 일과 같은 모양)
import styles from "../../TodoPage/components/TodoDetailModal.module.css"; // 할 일 상세 창과 같은 모양

// 일정 상세: 보여 주기만 한다. 수정·삭제는 부모(CalendarPage)가 넘겨준 함수가 처리 (할 일 상세 창과 같은 흐름)
// 칩·패널 일정 줄을 누르면 이 창 → [수정]을 눌러야 입력 창 (구글 캘린더처럼)
export default function EventDetailModal({ event, categoryName, onClose, onEdit, onDelete }) {
  // 날짜 줄: "2026.11.25 (수) · 02:00 – 03:30" / 종일이면 "2026.11.25 (수) · 하루 종일"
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
              {categoryName ?? "기타"}
            </span>
          </dd>
        </div>
        <div className={styles.row}>
          <dt><InfoIcon name="memo" className={styles.icon} />메모</dt>
          <dd className={event.memo ? styles.memo : styles.noMemo}>{event.memo ?? "메모 없음"}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        {/* [삭제][수정] — 할 일 상세 창과 같은 자리·색 (파란 버튼은 항상 오른쪽, D17) */}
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
