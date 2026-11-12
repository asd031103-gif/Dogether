
import styles from "./TimerModeSelector.module.css";

function TimerModeSelector({ mode, onChange, isRunning }) {
    return (
        <div className={styles.selector}>
            <button
                className={mode === "countdown" ? styles.active : ""}
                onClick={() => onChange("countdown")}
                disabled={isRunning}
            >
                카운트다운
            </button>

            <button
                className={mode === "stopwatch" ? styles.active : ""}
                onClick={() => onChange("stopwatch")}
                disabled={isRunning}
            >
                스톱워치
            </button>
        </div>
    );
}

export default TimerModeSelector;
