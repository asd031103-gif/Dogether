import { Link } from "react-router-dom";
import { loadGoals } from "../../../utils/loadGoals";
import {
  mockTodos,
  mockGoalContributions,
  mockTimeRecords,
} from "../../../data/goalTestData";
import { calculateGoalProgress } from "../../../utils/goalProgress";
import { formatDate, formatMonthDay } from "../../../utils/date";
import styles from "./GoalPanel.module.css";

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

// 진행 막대 (홈 주간 목표 카드와 같은 모양) — percent: 0~100
function ProgressBar({ percent }) {
  return (
    <div className={styles.bar}>
      <div className={styles.fill} style={{ width: `${percent}%` }} />
    </div>
  );
}

// 진행도 계산 — shortcut: 홈 주간 목표 카드처럼 태규님 목업 기록으로, 6단계에서 실제 Todo 연결
function getProgress(goal) {
  return calculateGoalProgress(goal, mockTodos, mockGoalContributions, mockTimeRecords);
}

// 패널 아래 목표 칸: 선택 날짜와 상관없이 항상 오늘 기준 (명세)
export default function GoalPanel() {
  const today = formatDate();
  // 오늘이 목표 기간 안에 들어가나?
  const isActiveToday = (goal) => goal.startDate <= today && today <= goal.endDate;

  const goals = loadGoals();
  // 오늘의 목표: 일간 + 시간형 (명세)
  const dailyGoals = goals.filter(
    (goal) => goal.periodType === "day" && goal.type === "time" && isActiveToday(goal),
  );
  // 주간 목표: 첫 번째 하나 (홈 카드와 같은 기준, 여러 개일 때는 협의 — PR에 적기)
  const weeklyGoal = goals.find((goal) => goal.periodType === "week" && isActiveToday(goal));

  // 오늘의 목표 줄마다 { goal, progress } 묶음
  const dailyRows = dailyGoals.map((goal) => ({ goal, progress: getProgress(goal) }));
  const dailyCurrent = round1(dailyRows.reduce((sum, row) => sum + row.progress.currentAmount, 0));
  const dailyTarget = dailyRows.reduce((sum, row) => sum + row.progress.targetAmount, 0);
  const dailyPercent = dailyTarget > 0 ? Math.min((dailyCurrent / dailyTarget) * 100, 100) : 0; // 합계 막대

  const weeklyProgress = weeklyGoal ? getProgress(weeklyGoal) : null;

  return (
    <>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.heading}>오늘의 목표</h3>
          {dailyRows.length > 0 && (
            // 합계는 시간 단위 (시간형 진행도는 C 함수가 시간으로 계산해 줌)
            <span className={styles.total}>
              {dailyCurrent} / {dailyTarget}시간
            </span>
          )}
        </div>
        {dailyRows.length > 0 && <ProgressBar percent={dailyPercent} />}
        {dailyRows.length === 0 ? (
          <p className={styles.empty}>오늘의 목표가 없어요.</p>
        ) : (
          <ul className={styles.list}>
            {dailyRows.map(({ goal, progress }) => {
              const isDone = progress.progressRate >= 100;
              return (
                <li key={goal.id} className={styles.row}>
                  <span className={isDone ? styles.done : styles.mark} aria-label={isDone ? "달성" : "진행 중"}>
                    {isDone ? "✓" : "○"}
                  </span>
                  <span className={styles.title}>{goal.title}</span>
                  <span className={styles.amount}>
                    {round1(progress.currentAmount)} / {progress.targetAmount}
                    {goal.unit} {/* 명세: goal.unit 기준 표시 */}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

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
          // shortcut: 명세는 /goals/:goalId인데 아직 주소가 없어서 /goals로 — 생기면 바꾸기
          <Link to="/goals" className={styles.weeklyRow}>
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
    </>
  );
}
