import styles from "./TimerModeSelector.module.css";

function TimerModeSelector({ mode, onChange, isRunning }) {
  return (
    <div className={styles.toggleGroup} aria-label="타이머 모드">
      <button
        type="button"
        className={`${styles.option} ${
          mode === "countdown" ? styles.active : ""
        }`}
        aria-pressed={mode === "countdown"}
        onClick={() =>{ if(mode !== "countdown") onChange("countdown");}}
        disabled={isRunning}
      >
        카운트다운
      </button>

      <button
        type="button"
        className={`${styles.option} ${
          mode === "stopwatch" ? styles.active : ""
        }`}
        aria-pressed={mode === "stopwatch"}
        onClick={() => {if(mode !== "stopwatch") onChange("stopwatch");}}
        disabled={isRunning}
      >
        스톱워치
      </button>
    </div>
  );
}

export default TimerModeSelector;