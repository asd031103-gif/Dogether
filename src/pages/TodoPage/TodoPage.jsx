import { useNavigate } from "react-router-dom";
import { useSocial } from "../../contexts/socialContext";
import { useTodos } from "../../contexts/todoContext";
import { mockUsers } from "../../data/socialMockData";
import { formatDate, getWeekDates } from "../../utils/date";
import styles from "./TodoPage.module.css";
import GreetingHeader from "./components/GreetingHeader";
import WeekPracticeStrip from "./components/WeekPracticeStrip";
import TodayTodoSummaryCard from "./components/TodayTodoSummaryCard";
import WeeklyGoalCard from "./components/WeeklyGoalCard";
import TodoList from "./components/TodoList";
import TogetherGoalCard from "./components/TogetherGoalCard";

const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"]; // getWeekDates 순서(일요일 시작)와 같게

// 오늘(오늘 기록이 없으면 어제)부터 거꾸로 하루씩, 접속한 날이 몇 일 이어지나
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
  const { currentUserId } = useSocial();
  const displayName = mockUsers.find((user) => user.id === currentUserId)?.displayName ?? "사용자";
  const { visitDates } = useTodos();
  const navigate = useNavigate();
  const today = formatDate();

  // 실천일 = 접속한 날 (팀 합의 2026-11-21). 이름은 명세 practiceSummary.practicedDates를 따른다
  const practicedDates = new Set(visitDates);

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
            {/* 홈의 ▶: 타이머 화면이 이 할 일을 골라 둔 채로 열리게 id를 같이 넘긴다 */}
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
