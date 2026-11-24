import { Link } from "react-router-dom";
import { mockGoals } from "../../../data/goalMockData";
import {
  mockTodos,
  mockGoalContributions,
  mockTimeRecords,
} from "../../../data/goalTestData";
import { calculateGoalProgress } from "../../../utils/goalProgress";
import { getRemainingDays } from "../../../utils/date";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./WeeklyGoalCard.module.css";

// shortcut: GoalPage와 같은 방식으로 localStorage에서 직접 읽음, 태규님이 목표 Context를 만들면 그걸로 교체
function loadGoals() {
  try {
    const saved = JSON.parse(localStorage.getItem("dogether-goals"));
    if (Array.isArray(saved)) return saved;
  } catch {
    // 저장값이 깨졌으면 목업으로
  }
  return mockGoals;
}

export default function WeeklyGoalCard() {
  // 주간 목표 중 첫 번째 하나 (여러 개일 때 기준은 협의 예정)
  const goal = loadGoals().find((item) => item.periodType === "week");

  if (!goal) {
    return (
      <section className={`${cardStyles.card} ${styles.weekly}`}>
        <h2 className={styles.label}>주간 목표</h2>
        <p className={styles.empty}>이번 주 목표가 아직 없어요.</p>
        <Link to="/goals" className={styles.link}>목표 만들기</Link>
      </section>
    );
  }

  // shortcut: 진행도는 태규님 목업 기록으로 계산, 6단계에서 실제 Todo 연결
  const progress = calculateGoalProgress(
    goal,
    mockTodos,
    mockGoalContributions,
    mockTimeRecords,
  );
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
