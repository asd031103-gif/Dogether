import { Link } from "react-router-dom";
import { useGoals } from "../../../contexts/goalContext";
import { formatDate, formatMonthDay, getRemainingDays } from "../../../utils/date";
import { canShowOnHome, compareHomeGoals, getHomePinType } from "../../../utils/homeGoal";
import styles from "./GoalPanel.module.css";

const ACTIVE_LIMIT = 3; // 진행 중인 목표는 3개까지, 더 있으면 "목표 전체 보기"

// 시간 숫자 다듬기: 1.25 → 1.3 (시간형은 소수가 나올 수 있어서)
function round1(value) {
  return Math.round(value * 10) / 10;
}

// 기간 글자: 같은 달이면 "11월 23일 – 29일", 달이 다르면 "11월 30일 – 12월 6일" (명세 예: 9월 21일–27일)
function formatGoalPeriod(startDate, endDate) {
  const sameMonth = startDate.slice(0, 7) === endDate.slice(0, 7);
  const endText = sameMonth ? `${Number(endDate.slice(8))}일` : formatMonthDay(endDate, false);
  return `${formatMonthDay(startDate, false)} – ${endText}`;
}

// 남은 날: 0 → "D-day", 30 → "D-30"
function formatDday(endDate) {
  const days = getRemainingDays(endDate);
  return days === 0 ? "D-day" : `D-${days}`;
}

// 진행 막대 (홈 주간 목표 카드와 같은 모양) — percent: 0~100
function ProgressBar({ percent }) {
  return (
    <div className={styles.bar}>
      <div className={styles.fill} style={{ width: `${percent}%` }} />
    </div>
  );
}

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

  const activeGoals = myGoals.filter(isActiveToday);
  // 2026-11-26 주간 목표: 홈 카드와 같은 기준 (태규님 homeGoal — 📌 고정 먼저, 없으면 마감 가까운 것)
  const weeklyGoal = activeGoals
    .filter((goal) => getHomePinType(goal) === "weekly" && canShowOnHome(goal))
    .toSorted(compareHomeGoals)[0];
  const weeklyProgress = weeklyGoal ? getProgress(weeklyGoal) : null;
  // 진행 중인 목표: 위 주간 목표 하나만 빼고 전부 (다른 주간·함께하기 주간 목표도 여기), 마감 가까운 순
  const otherGoals = activeGoals.filter((goal) => goal !== weeklyGoal).toSorted(byEndDate);

  return (
    <>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.heading}>주간 목표</h3>
          {weeklyGoal && (
            <span className={styles.period}>
              {formatGoalPeriod(weeklyGoal.startDate, weeklyGoal.endDate)}
            </span>
          )}
        </div>
        {weeklyGoal ? (
          <Link to={`/goals/${weeklyGoal.id}`} className={styles.linkRow}>
            <span className={styles.title}>{weeklyGoal.title}</span>
            <span className={styles.amount}>
              {Math.round(weeklyProgress.progressRate)}% · {round1(weeklyProgress.currentAmount)}/
              {weeklyProgress.targetAmount}
              {weeklyGoal.unit}
            </span>
          </Link>
        ) : (
          <p className={styles.empty}>이번 주 목표가 없어요.</p>
        )}
        {weeklyGoal && <ProgressBar percent={weeklyProgress.progressRate} />}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.heading}>진행 중인 목표</h3>
          {otherGoals.length > ACTIVE_LIMIT && (
            <Link to="/goals" className={styles.more}>목표 전체 보기 →</Link>
          )}
        </div>
        {otherGoals.length === 0 ? (
          <p className={styles.empty}>진행 중인 목표가 없어요.</p>
        ) : (
          <ul className={styles.list}>
            {otherGoals.slice(0, ACTIVE_LIMIT).map((goal) => {
              const progress = getProgress(goal);
              return (
                <li key={goal.id}>
                  <Link to={`/goals/${goal.id}`} className={styles.linkRow}>
                    <span className={styles.title}>{goal.title}</span>
                    {isTogether(goal) && <span className={styles.together}>👥 함께</span>}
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
      </section>
    </>
  );
}
