import { Link } from "react-router-dom";
import { loadGoals } from "../../../utils/loadGoals";
import {
  mockTodos,
  mockGoalContributions,
  mockTimeRecords,
} from "../../../data/goalTestData";
import { calculateGoalProgress } from "../../../utils/goalProgress";
import {getWeekDates} from "../../../utils/date"
import { useGoals } from "../../../contexts/goalContext"
import { getRemainingDays } from "../../../utils/date";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./WeeklyGoalCard.module.css";

export default function WeeklyGoalCard() {
  const { myGoals, getProgress } = useGoals();
  const week = getWeekDates();
  const period = { startDate: week[0], endDate: week[6] };
  const goal = myGoals.find((item) => item.periodType === "week" &&
    item.startDate <= period.endDate && item.endDate >= period.startDate);

  if (!goal) {
    return (
      <section className={`${cardStyles.card} ${styles.weekly}`}>
        <h2 className={styles.label}>주간 목표</h2>
        <p className={styles.empty}>이번 주 목표가 아직 없어요.</p>
        <Link to="/goals" className={styles.link}>목표 만들기</Link>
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
      <h2 className={styles.label}>
        주간 목표 · {remainingDays >= 0 ? `${remainingDays}일 남음` : "종료"}
      </h2>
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
    </section>
  );
}
