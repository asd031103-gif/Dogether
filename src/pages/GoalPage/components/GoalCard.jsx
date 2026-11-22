import Button from "../../../components/common/ui/Button";
import styles from "../../GoalSocial.module.css";

const visibilityLabels = { public: "전체 공개", friends: "친구 공개", private: "비공개" };

export default function GoalCard({ goal, progress, onDelete, onEdit }) {
  const percent = progress.progressRate.toFixed(1);
  const currentAmount = Number(progress.currentAmount.toFixed(2));

  return (
    <article className={styles.panel}>
      <div className={styles.header}>
        <h3 className={styles.heading}>{goal.title}</h3>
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
      <div className={styles.actions}>
        <Button variant="secondary" onClick={() => onEdit(goal.id)}>수정</Button>
        <Button variant="text" className={styles.danger} onClick={() => onDelete(goal.id)}>삭제</Button>
      </div>
    </article>
  );
}
