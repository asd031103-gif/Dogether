import { Link } from "react-router-dom";
import { useGoals } from "../../../contexts/goalContext";
import { formatDate, getRemainingDays } from "../../../utils/date";
import styles from "./GoalPanel.module.css";

const ACTIVE_LIMIT = 3; // 진행 중인 목표는 3개까지 (나머지는 "목표 전체 보기"에서)

// 시간 숫자 다듬기: 1.25 → 1.3 (시간형은 소수가 나올 수 있어서)
function round1(value) {
  return Math.round(value * 10) / 10;
}

// 남은 날: 0 → "D-day", 30 → "D-30"
function formatDday(endDate) {
  const days = getRemainingDays(endDate);
  return days === 0 ? "D-day" : `D-${days}`;
}

// 기간 유형 뱃지 글자 (태규님 목표의 periodType)
const PERIOD_LABELS = { day: "일간", week: "주간", month: "월간", year: "연간" };

// 패널 아래 목표 칸: 선택 날짜와 상관없이 항상 오늘 기준 (명세). 내 목표만 (태규님 useGoals)
export default function GoalPanel() {
  const { myGoals, togetherGroups, getProgress } = useGoals();
  const today = formatDate();
  // 오늘이 목표 기간 안에 들어가나?
  const isActiveToday = (goal) => goal.startDate <= today && today <= goal.endDate;
  // 함께하기 목표: 남의 목표에 참여했거나(togetherGroupId), 내 목표에 누가 참여했거나(그룹 원본)
  const groupIds = new Set(togetherGroups.map((group) => group.id));
  const isTogether = (goal) => goal.togetherGroupId != null || groupIds.has(goal.id);
  const byEndDate = (a, b) => a.endDate.localeCompare(b.endDate);

  // 2026-11-27 주간 목표 칸을 따로 두지 않고 하나로: 오늘 진행 중인 내 목표 전부, 마감 가까운 순
  const activeGoals = myGoals.filter(isActiveToday).toSorted(byEndDate);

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
