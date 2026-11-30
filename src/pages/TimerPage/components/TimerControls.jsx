
import Button from "../../../components/common/ui/Button";
import styles from "./TimerControls.module.css";

function TimerControls({
    isRunning,
    canStart = true,
    onStart,
    onPause,
    onFinish,
    canFinish = false,
}) {
    return (
        <div className={styles.controls}>
            <Button
                className={styles.mainButton}
                onClick={isRunning ? onPause : onStart}
                disabled={!isRunning && !canStart}
            >
                {/* 디자인은 AI 활용 */}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    {isRunning ? <path d="M4 3h2v10H4zm6 0h2v10h-2z" /> : <path d="M5 3l8 5-8 5z" />}
                </svg>
                {isRunning ? "일시정지" : "시작"}
            </Button>

            <Button
                className={styles.finishButton}
                variant="secondary"
                onClick={onFinish}
                disabled={!canFinish}
            >
                종료 후 기록
            </Button>
        </div>
    );
}

export default TimerControls;
