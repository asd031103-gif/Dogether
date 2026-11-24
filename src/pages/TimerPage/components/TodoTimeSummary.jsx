import TodoList from "../../TodoPage/components/TodoList";


function TodoTimeSummary({onTimerCallback}) {

  return (
    <>
        <TodoList onTimerClick={onTimerCallback} />
    </>
  );
}

export default TodoTimeSummary;
