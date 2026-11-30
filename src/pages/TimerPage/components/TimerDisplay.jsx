import { useId } from "react";
import styles from "./TimerDisplay.module.css";

const CENTER = 128;
const RADIUS = 116;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SECONDS_PER_LAP = 60;

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function TimerDisplay({
    time,
    totalTime = null,
    isRunning = false,
    onMinutesChange,
    onSecondsChange,
    children,
}) {
    const gradientId = useId();
    const isStopwatch = totalTime === null;
    const ratio = isStopwatch
        ? (time % SECONDS_PER_LAP) / SECONDS_PER_LAP
        : (totalTime > 0 ? (totalTime - time) / totalTime : 0);
    const progress = Math.min(Math.max(ratio, 0), 1);
    const angle = progress * 2 * Math.PI;

    const minutesText = String(Math.floor(time / 60) % 1000).padStart(2, "0");
    const secondsText = String(time % 60).padStart(2, "0");
    const isLongTime = minutesText.length >= 4;

    return (
        <div className={styles.clock}>
            {/*아래 타이머 디스플레이 화면 및 관련 코드들은 AI를 활용하여 제작하였음 */}
            <svg className={styles.ring} viewBox="0 0 256 256" aria-hidden="true">
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="75%" y2="100%">
                        <stop stopColor="#79aaff" />
                        <stop offset="1" stopColor="#2465ff" />
                    </linearGradient>
                </defs>
                <circle className={styles.track} cx={CENTER} cy={CENTER} r={RADIUS} />
                {progress > 0 && (
                    <>
                        <circle
                            className={styles.progress}
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS}
                            transform={`rotate(-90 ${CENTER} ${CENTER})`}
                            stroke={`url(#${gradientId})`}
                            strokeDasharray={`${progress * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                        />
                        <circle
                            className={styles.marker}
                            cx={CENTER + RADIUS * Math.sin(angle)}
                            cy={CENTER - RADIUS * Math.cos(angle)}
                            r="9"
                        />
                    </>
                )}
            </svg>
            <div className={styles.running}>{children}</div>
            <div className={styles.readout}>
                {!isStopwatch && !isRunning ? (
                    <div
                        className={`${styles.time} ${styles.timeInputs} ${isLongTime ? styles.longTime : ""
                            }`}
                    >
                        <input
                            className={styles.timeInput}
                            style={{ width: `${minutesText.length + 0.4}ch` }}
                            aria-label="카운트다운 분"
                            type="number"
                            min="0"
                            max="9999"
                            step="1"
                            value={minutesText}
                            onChange={onMinutesChange}
                            onFocus={(event) => event.target.select()}
                        />
                        <span aria-hidden="true">:</span>
                        <input
                            className={styles.timeInput}
                            aria-label="카운트다운 초"
                            type="number"
                            min="0"
                            max="59"
                            step="1"
                            value={secondsText}
                            onChange={onSecondsChange}
                            onFocus={(event) => event.target.select()}
                        />
                    </div>
                ) : (
                    <span className={styles.time}>{formatTime(time)}</span>
                )}
                {!isStopwatch && (
                    <span className={styles.total}>/ {formatTime(totalTime)}</span>
                )}
            </div>
        </div>
    );
}

export default TimerDisplay;
