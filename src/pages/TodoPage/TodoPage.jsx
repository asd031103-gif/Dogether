import { useNavigate } from "react-router-dom";
import { useSocial } from "../../contexts/socialContext";
import { useTodos } from "../../contexts/todoContext";
import { formatDate, getWeekDates } from "../../utils/date";
import styles from "./TodoPage.module.css";
import GreetingHeader from "./components/GreetingHeader";
import WeekPracticeStrip from "./components/WeekPracticeStrip";
import TodayTodoSummaryCard from "./components/TodayTodoSummaryCard";
import WeeklyGoalCard from "./components/WeeklyGoalCard";
import TodoList from "./components/TodoList";
import TogetherGoalCard from "./components/TogetherGoalCard";

const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

// 연속 접속일 계산
// 듀오링고 연속 학습(스트릭) 기획 참고
// 참고: MDN Date.setDate() - https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Date/setDate
function countStreak(practicedDates) {
  const day = new Date();
  if (!practicedDates.includes(formatDate(day))) day.setDate(day.getDate() - 1);

  let streak = 0;
  while (practicedDates.includes(formatDate(day))) {
    streak += 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

function TodoPage() {
  const { users, currentUserId } = useSocial();
  const displayName = users.find((user) => user.id === currentUserId)?.displayName ?? "사용자";
  const { visitDates } = useTodos();
  const navigate = useNavigate();
  const today = formatDate();

  const practicedDates = visitDates;

  const weekDays = getWeekDates().map((date, i) => ({
    dayName: DAY_NAMES[i],
    date: Number(date.slice(8)),
    isPracticed: practicedDates.includes(date),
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

        <div className={styles.columns}>
          <div className={styles.mainColumn}>
            <div className={styles.summaryCards}>
              <TodayTodoSummaryCard />
              <WeeklyGoalCard />
            </div>
            {/* 타이머로 이동 (할 일 id 같이 넘김) */}
            {/* 참고: React Router useNavigate state - https://reactrouter.com/api/hooks/useNavigate */}
            <TodoList onTimerClick={(todo) => navigate("/timer", { state: { todoId: todo.id } })} />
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
