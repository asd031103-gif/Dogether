import { useTodos } from "../../../contexts/todoContext";
import { formatDate, isTodoInRange } from "../../../utils/date";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TodayTodoSummaryCard.module.css";

// 오늘 할 일 완료 수 / 전체 수 (목록 필터와 관계없이 오늘 전체를 센다)
export default function TodayTodoSummaryCard() {
  const { todos } = useTodos();
  const today = formatDate();

  const todayTodos = todos.filter((todo) => isTodoInRange(todo, today, today)); // 기간 할 일은 기간 동안 매일 셈
  const doneCount = todayTodos.filter((todo) => todo.isCompleted).length;
  const totalCount = todayTodos.length;
  const percent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  return (
    <section className={`${cardStyles.card} ${styles.summary}`}>
      <h2 className={styles.label}>오늘의 할 일</h2>
      <p className={styles.value}>
        {doneCount}
        {/* 완료 수는 크게, "/ 전체"는 작고 연하게 */}
        <span className={styles.total}> / {totalCount}</span>{" "}
        <span className={styles.unit}>완료</span>
      </p>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
