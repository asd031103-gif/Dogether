
import styles from "./TimerModeSelector.module.css";

function TimerModeSelector({ mode, onChange, isRunning }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={mode === "stopwatch"}
            aria-label="스톱워치 모드"
            className={styles.selector}
            onClick={() => onChange(mode === "countdown" ? "stopwatch" : "countdown")}
            disabled={isRunning}
        >
            <span>{mode === "countdown" ? "카운트다운" : "스톱워치"}</span>
            <span className={styles.track} aria-hidden="true">
                <span className={styles.thumb} />
            </span>
        </button>
    );
}

export default TimerModeSelector;
