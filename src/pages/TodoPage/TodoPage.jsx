import { useTodos } from "../../contexts/todoContext";
import { formatDate, getWeekDates } from "../../utils/date";
import styles from "./TodoPage.module.css";
import GreetingHeader from "./components/GreetingHeader";
import WeekPracticeStrip from "./components/WeekPracticeStrip";
import TodayTodoSummaryCard from "./components/TodayTodoSummaryCard";
import WeeklyGoalCard from "./components/WeeklyGoalCard";
import TodoList from "./components/TodoList";
import TogetherGoalCard from "./components/TogetherGoalCard";

const DAY_NAMES = ["월", "화", "수", "목", "금", "토", "일"];

// 오늘(오늘 아직 안 했으면 어제)부터 거꾸로 하루씩, 실천한 날이 몇 일 이어지나
function countStreak(practicedDates) {
  const day = new Date();
  if (!practicedDates.has(formatDate(day))) day.setDate(day.getDate() - 1);

  let streak = 0;
  while (practicedDates.has(formatDate(day))) {
    streak += 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

function TodoPage() {
  const displayName = "유빈";
  const { todos } = useTodos();
  const today = formatDate();

  // shortcut: 창호님 practiceSummary 전이라 "할 일을 하나라도 완료한 날"을 실천일로 계산, 받으면 교체
  const practicedDates = new Set(
    todos
      .filter((todo) => todo.isCompleted && todo.completedAt)
      .map((todo) => todo.completedAt.slice(0, 10)),
  );

  const weekDays = getWeekDates().map((date, i) => ({
    dayName: DAY_NAMES[i],
    date: Number(date.slice(8)),
    isPracticed: practicedDates.has(date),
    isToday: date === today,
  }));

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <GreetingHeader displayName={displayName} />

        <WeekPracticeStrip
          monthLabel={new Date().getMonth() + 1}
          currentStreakDays={countStreak(practicedDates)}
          weekDays={weekDays}
        />

        {/* 왼쪽: 요약 카드 2개 + 오늘의 할 일 / 오른쪽: 함께하는 목표 */}
        <div className={styles.columns}>
          <div className={styles.mainColumn}>
            <div className={styles.summaryCards}>
              <TodayTodoSummaryCard />
              <WeeklyGoalCard />
            </div>
            <TodoList />
          </div>

          <aside className={styles.sideColumn}>
            <TogetherGoalCard />
          </aside>
        </div>
      </div>
    </div>
  );
}

export default TodoPage;
