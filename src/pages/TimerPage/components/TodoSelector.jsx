import styles from "./TodoSelector.module.css";



function TodoSelector({
    todos,
    selectedTodoId,
    onClick,
    measuredSeconds = 0,
    remainingSeconds = 0,
    isRunning = false,
}) {
    const selectedTodo = todos.find((todo) => todo.id === selectedTodoId);
    if (!selectedTodo) return null;

    const timeFormat = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainder = seconds % 60;
        return remainder === 0 ? `${minutes}분` : `${minutes}분 ${remainder}초`;
    }

    return (

        <div className={styles.selector}>
            <p className={styles.description}>
                예상 {timeFormat(selectedTodo.allocatedTimeSeconds)} 중 {timeFormat(measuredSeconds)} 측정
                {" · "}남은 시간 {timeFormat(remainingSeconds)}
                {isRunning ? "" : "부터 시작"}
            </p>
            <div className={styles.connection}>
                
                <span className={styles.title}>
                    <span className={styles.caption}>연결된 할 일</span>
                    {selectedTodo.title}
                </span>
                <button
                    type="button"
                    className={styles.disconnectButton}
                    onClick={() => onClick?.(null)}
                    disabled={isRunning}
                    aria-label={`${selectedTodo.title} 연결 해제`}
                >
                    연결 해제
                </button>
            </div>

        </div>
    );
}

export default TodoSelector;
