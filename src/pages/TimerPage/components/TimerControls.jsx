
import Button from "../../../components/common/ui/Button";
import styles from "./TimerControls.module.css";

function TimerControls({
    isRunning,
    canStart = true,
    onStart,
    onPause,
    onReset
}) {
    return (
        <div className={styles.controls}>
            <Button
                className={styles.mainButton}
                onClick={isRunning ? onPause : onStart}
                disabled={!isRunning && !canStart}
            >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    {isRunning ? <path d="M4 3h2v10H4zm6 0h2v10h-2z" /> : <path d="M5 3l8 5-8 5z" />}
                </svg>
                {isRunning ? "일시정지" : "시작"}
            </Button>

            <Button className={styles.resetButton} variant="secondary" onClick={onReset}>
            
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 3a5 5 0 1 1-4.3 2.5M8 3 5.5 1.5M8 3 5.5 4.5" />
                </svg>
                초기화
            </Button>
        </div>
    );
}

export default TimerControls;
