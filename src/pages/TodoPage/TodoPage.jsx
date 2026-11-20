import styles from "./TodoPage.module.css";
import GreetingHeader from "./components/GreetingHeader";
import WeekPracticeStrip from "./components/WeekPracticeStrip";
import TodoList from "./components/TodoList";

const weekDays = [
  { dayName: "월", date: 16, isPracticed: true, isToday: false },
  { dayName: "화", date: 17, isPracticed: true, isToday: false },
  { dayName: "수", date: 18, isPracticed: true, isToday: true },
  { dayName: "목", date: 19, isPracticed: false, isToday: false },
  { dayName: "금", date: 20, isPracticed: false, isToday: false },
  { dayName: "토", date: 21, isPracticed: false, isToday: false },
  { dayName: "일", date: 22, isPracticed: false, isToday: false },
];

function TodoPage() {
  const displayName = "유빈";

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <GreetingHeader displayName={displayName} />

        <WeekPracticeStrip
          monthLabel={11}
          currentStreakDays={3}
          weekDays={weekDays}
        />

        <TodoList />
      </div>
    </div>
  );
}

export default TodoPage;