import styles from "./TodoSelector.module.css";

function TodoSelector({ todos, selectedTodoId, onClick }) {
  const selectedTodo = todos.find((todo) => todo.id === selectedTodoId);
  if (!selectedTodo) return null;

  return (
    <div className={styles.selector}>
      <span className={styles.title} title={selectedTodo.title}>
        <span className={styles.caption}>연결된 할 일</span>
        {selectedTodo.title}
      </span>
      <button
        type="button"
        className={styles.disconnectButton}
        onClick={() => onClick?.(null)}
        aria-label={`${selectedTodo.title} 연결 해제`}
      >
        연결 해제
      </button>
    </div>
  );
}

export default TodoSelector;
