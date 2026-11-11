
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
            {isRunning ? (
                <Button onClick={onPause}>
                    일시정지
                </Button>
            ) : (
                <Button
                    onClick={onStart}
                    disabled={!canStart}
                >
                    시작
                </Button>
            )}

            <Button onClick={onReset}>
                초기화
            </Button>
        </div>
    );
}

export default TimerControls;
