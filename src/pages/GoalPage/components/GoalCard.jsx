import Button from "../../../components/common/ui/Button";
import { Link } from "react-router-dom";
import styles from "../../shared/GoalSocial.module.css";

const visibilityLabels = { public: "전체 공개", friends: "친구 공개", private: "비공개" };
const pinLabels = { weekly: "주간 목표", together: "함께하는 목표" };

export default function GoalCard({ goal, progress, onDelete, onEdit, pinType, onTogglePin }) {
  const percent = progress.progressRate.toFixed(1);
  const currentAmount = Number(progress.currentAmount.toFixed(2));
  const pinLabel = pinLabels[pinType];
  const canPin = pinLabel && onTogglePin;

  return (
    <article className={styles.panel}>
      <div className={styles.header}>
        <h3 className={styles.heading}>
          {onEdit ? <Link to={`/goals/${goal.id}`}>{goal.title}</Link> : goal.title}
        </h3>
        <span className={styles.badge}>
          {goal.togetherGroupId != null ? "같이하기" : visibilityLabels[goal.visibility] ?? "비공개"}
        </span>
      </div>
      {goal.description && <p>{goal.description}</p>}
      <p className={styles.meta}>{goal.startDate} ~ {goal.endDate}</p>
      <div className={styles.header}>
        <strong className={styles.percent}>{percent}%</strong>
        <span className={styles.meta}>{currentAmount} / {progress.targetAmount}{goal.unit}</span>
      </div>
      <progress className={styles.progress} aria-label={`${goal.title} 진행도`}
        value={progress.progressRate} max="100" />
      {(onEdit || onDelete || canPin) && (
        <div className={styles.actions}>
          {canPin && (
            <Button variant="secondary" aria-pressed={goal.isShownOnHome === true} onClick={onTogglePin}>
              {`📌 ${pinLabel}${goal.isShownOnHome ? " 해제" : ""}`}
            </Button>
          )}
          {onEdit && <Button variant="secondary" onClick={() => onEdit(goal.id)}>수정</Button>}
          {onDelete && <Button variant="secondary" className={styles.danger} onClick={() => onDelete(goal.id)}>삭제</Button>}
        </div>
      )}
    </article>
  );
}
