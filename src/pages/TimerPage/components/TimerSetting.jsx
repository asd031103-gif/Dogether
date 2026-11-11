
import styles from "./TimerSetting.module.css";

function TimerSetting({
    minutes,
    seconds,
    onMinutesChange,
    onSecondsChange,
    disabled
}) {
    return (
        <div className={styles.setting}>
            <label htmlFor="timerMinutes">시간 설정</label>

            <input
                id="timerMinutes"
                type="number"
                min="0"
                value={minutes}
                onChange={onMinutesChange}
                disabled={disabled}
            />

            <span>분</span>

            <input
                id="timerSeconds"
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={onSecondsChange}
                disabled={disabled}
            />

            <span>초</span>
        </div>
    );
}

export default TimerSetting;
