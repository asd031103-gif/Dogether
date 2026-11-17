import styles from "./TimerRecords.module.css";
import cardStyles from "../../../components/common/ui/Card.module.css";

function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}분 ${seconds}초`;
}

function TodoTimeSummary({ items, loadError }) {
  return (
    <section className={`${cardStyles.card} ${styles.panel}`}>
      <h2>할 일 기록</h2>

      {loadError ? (
        <p role="alert">할 일별 시간 기록을 불러오지 못했습니다.</p>
      ) : items.length === 0 ? (
        <p>표시할 할 일이 없습니다.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <strong>{item.title}</strong>
              <div className={styles.details}>
                할당 {formatDuration(item.allocatedTimeSeconds)}
                {" · "}
                누적 {formatDuration(item.usedSeconds)}
                {" · "}
                남음 {formatDuration(item.remainingSeconds)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoTimeSummary;
