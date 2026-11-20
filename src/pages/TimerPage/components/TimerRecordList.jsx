import { useState } from "react";
import Button from "../../../components/common/ui/Button";
import Modal from "../../../components/common/ui/Modal";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TimerRecords.module.css";

function RecordItems({ records, todos, onDelete }) {
    return (
        <ul className={styles.recordItems}>
            {records.map((record) => {
                const todo = todos.find((item) => item.id === record.todoId);
                const title = record.todoId === null
                    ? "타이머"
                    : (todo?.title ?? "알 수 없는 할 일");
                const minutes = Math.floor(record.durationSeconds / 60);
                const seconds = record.durationSeconds % 60;

                return (
                    <li key={record.id} className={styles.recordRow}>
                        <div className={styles.recordBody}>
                            <strong>{title}</strong>
                            <div className={styles.details}>
                                {minutes}분 {seconds}초
                                {" · "}
                                <time dateTime={record.endedAt}>
                                    {new Date(record.endedAt).toLocaleString("ko-KR")}
                                </time>
                            </div>
                        </div>

                        <button
                            type="button"
                            className={styles.deleteButton}
                            aria-label={`${title} ${minutes}분 ${seconds}초 기록 삭제`}
                            onClick={() => onDelete(record.id)}
                        >
                            삭제
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}

function TimerRecordList({ records, todos, loadError, onDelete, recordMessage }) {
    const [isOpen, setIsOpen] = useState(false);
    const hasRecords = records.length > 0;

    return (
        <>
            <section className={`${cardStyles.card} ${styles.panel}`}>
                <div className={styles.recordHeader}>
                    <h2>최근 기록</h2>
                    {hasRecords && (
                        <button className={styles.viewAllButton} onClick={() => setIsOpen(true)}>
                            전체 보기
                        </button>
                    )}
                </div>

                {loadError && (
                    <p role="alert">저장된 기록을 불러오지 못했습니다.</p>
                )}
                {!loadError && !hasRecords && (
                    <p>아직 저장된 기록이 없습니다.</p>
                )}
                {hasRecords && (
                    <RecordItems records={records.slice(0, 10)} todos={todos} onDelete={onDelete} />
                )}
            </section>

            {isOpen && (
                <Modal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    title="전체 시간 기록"
                >
                    <RecordItems records={records} todos={todos} onDelete={onDelete} />
                </Modal>
            )}
        </>
    );
}

export default TimerRecordList;