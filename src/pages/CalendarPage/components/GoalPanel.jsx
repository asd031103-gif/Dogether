import { Link } from "react-router-dom";
import { useGoals } from "../../../contexts/goalContext";
import { formatDate, getRemainingDays } from "../../../utils/date";
import styles from "./GoalPanel.module.css";

const ACTIVE_LIMIT = 3;

function round1(value) {
  return Math.round(value * 10) / 10;
}

function formatDday(endDate) {
  const days = getRemainingDays(endDate);
  return days === 0 ? "D-day" : `D-${days}`;
}

const PERIOD_LABELS = { day: "일간", week: "주간", month: "월간", year: "연간" };

export default function GoalPanel() {
  const { myGoals, togetherGroups, getProgress } = useGoals();
  const today = formatDate();
  const isActiveToday = (goal) => goal.startDate <= today && today <= goal.endDate;
  const groupIds = togetherGroups.map((group) => group.id);
  const isTogether = (goal) => goal.togetherGroupId != null || groupIds.includes(goal.id);
  const byEndDate = (a, b) => a.endDate.localeCompare(b.endDate);

  const activeGoals = myGoals.filter(isActiveToday).sort(byEndDate);

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h3 className={styles.heading}>진행 중인 목표</h3>
        <Link to="/goals" className={styles.more}>목표 전체 보기 →</Link>
      </div>
      {activeGoals.length === 0 ? (
        <p className={styles.empty}>진행 중인 목표가 없어요.</p>
      ) : (
        <ul className={styles.list}>
          {activeGoals.slice(0, ACTIVE_LIMIT).map((goal) => {
            const progress = getProgress(goal);
            return (
              <li key={goal.id}>
                <Link to={`/goals/${goal.id}`} className={styles.linkRow}>
                  <span className={styles.title}>{goal.title}</span>
                  {PERIOD_LABELS[goal.periodType] && (
                    <span className={styles.periodTag}>{PERIOD_LABELS[goal.periodType]}</span>
                  )}
                  {isTogether(goal) && <span className={styles.together}>함께</span>}
                  <span className={styles.amount}>
                    {round1(progress.currentAmount)} / {progress.targetAmount}
                    {goal.unit} · {formatDday(goal.endDate)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>  );
}
