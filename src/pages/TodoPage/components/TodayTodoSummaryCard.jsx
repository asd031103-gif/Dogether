import { useTodos } from "../../../contexts/todoContext";
import { formatDate, isTodoInRange } from "../../../utils/date";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TodayTodoSummaryCard.module.css";

export default function TodayTodoSummaryCard() {
  const { todos } = useTodos();
  const today = formatDate();

  const todayTodos = todos.filter((todo) => isTodoInRange(todo, today, today));
  const doneCount = todayTodos.filter((todo) => todo.isCompleted).length;
  const totalCount = todayTodos.length;
  const percent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  return (
    <section className={`${cardStyles.card} ${styles.summary}`}>
      <h2 className={styles.label}>오늘의 할 일</h2>
      <p className={styles.value}>
        {doneCount}
        <span className={styles.total}> / {totalCount}</span>{" "}
        <span className={styles.unit}>완료</span>
      </p>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
