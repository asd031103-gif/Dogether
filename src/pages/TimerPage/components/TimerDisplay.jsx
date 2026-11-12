
import styles from "./TimerDisplay.module.css";

function TimerDisplay({ time }) {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return (
        <div className={styles.time}>
            {String(minutes).padStart(2, "0")}:
            {String(seconds).padStart(2, "0")}
        </div>
    );
}

export default TimerDisplay;
