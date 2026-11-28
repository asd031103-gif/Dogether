import { Link } from "react-router-dom";
import { useGoals } from "../../../contexts/goalContext";
import { getRemainingDays, getWeekDates } from "../../../utils/date";
import { canShowOnHome, compareHomeGoals } from "../../../utils/homeGoal";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./WeeklyGoalCard.module.css";

export default function WeeklyGoalCard() {
  const { myGoals, getProgress, getPinType } = useGoals();
  const week = getWeekDates();
  const period = { startDate: week[0], endDate: week[6] };
  const goal = myGoals.filter((item) => canShowOnHome(item) && getPinType(item) === "weekly" &&
    item.startDate <= period.endDate && item.endDate >= period.startDate)
    .toSorted(compareHomeGoals)[0];

  if (!goal) {
    return (
      <section className={`${cardStyles.card} ${styles.weekly}`}>
        <h2 className={styles.label}>주간 목표</h2>
        <p className={styles.empty}>이번 주 목표가 아직 없어요.</p>
        <Link to="/goals" state={{ periodType: "week" }} className={styles.link}>목표 만들기 →</Link>
      </section>
    );
  }

  const progress = getProgress(goal, period);
  const remainingDays = getRemainingDays(goal.endDate);
  const percent = Math.round(progress.progressRate);
  // 시간형은 시간 단위 소수가 나올 수 있어 소수 첫째 자리까지
  const currentAmount = Math.round(progress.currentAmount * 10) / 10;

  return (
    <section className={`${cardStyles.card} ${styles.weekly}`}>
      {/* 2026-11-26 남은 날은 함께하는 목표 카드처럼 D-day 알약 */}
      <div className={styles.header}>
        <h2 className={styles.label}>
          주간 목표 · <span className={styles.goalTitle}>{goal.title}</span>
        </h2>
        <span className={styles.dday}>{remainingDays >= 0 ? `D-${remainingDays}` : "종료"}</span>
      </div>
      <p className={styles.value}>
        {percent}%{" "}
        <span className={styles.unit}>
          {currentAmount} / {progress.targetAmount}
          {goal.unit} 달성
        </span>
      </p>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
      <Link to={`/goals/${goal.id}`} className={styles.link}>상세 보기 →</Link>
    </section>
  );
}
