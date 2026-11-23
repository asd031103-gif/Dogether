import TodoList from "../../TodoPage/components/TodoList";


function TodoTimeSummary() {

  return (
    <>
        {/* onTimerClick을 안 넘겨서 ▶는 숨김. 타이머 화면용 동작이 필요하면 onTimerClick={(todo) => ...} 추가 — 유빈 */}
        <TodoList className={styles.panel} />
    </>
  );
}

export default TodoTimeSummary;
