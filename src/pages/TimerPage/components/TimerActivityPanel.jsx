import { useState } from "react";
import TodoTimeSummary from "./TodoTimeSummary";
import TimerRecordList from "./TimerRecordList";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TimerActivityPanel.module.css";

function TimerActivityPanel({
    records,
    todos,
    loadError,
    recordMessage,
    onTimerCallback,
    onDeleteRecord,
}) {
    const [showRecords, setShowRecords] = useState(true);

    return (
        <section className={`${cardStyles.card} ${styles.panel}`}>
            <div className={styles.header}>
                <div className={styles.toggleGroup} aria-label="타이머 활동 보기">
                    <button
                        type="button"
                        className={`${styles.toggleOption} ${showRecords ? styles.active : ""
                            }`}
                        aria-pressed={!showRecords}
                        onClick={() => setShowRecords(true)}
                    >
                        할 일 목록
                    </button>

                    <button
                        type="button"
                        className={`${styles.toggleOption} ${!showRecords ? styles.active : ""
                            }`}
                        aria-pressed={showRecords}
                        onClick={() => setShowRecords(false)}
                    >
                        최근 기록
                    </button>
                </div>
            </div>
            {showRecords ? <div className={styles.content} >
                <TodoTimeSummary onTimerCallback={onTimerCallback} />
            </div> :
                <div className={styles.content} >
                    <TimerRecordList
                        records={records}
                        todos={todos}
                        loadError={loadError}
                        recordMessage={recordMessage}
                        onDelete={onDeleteRecord}
                    />
                </div>
            }


        </section>
    );
}

export default TimerActivityPanel;