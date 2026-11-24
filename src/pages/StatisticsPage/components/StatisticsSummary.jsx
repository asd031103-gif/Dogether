import styles from "./StatisticsDisplay.module.css";

function StatisticsSummary({
  totalTodoCount,
  completedTodoCount,
  totalDurationSeconds,
}) {
  const hours = Math.floor(totalDurationSeconds / 3600);
  const minutes = Math.floor((totalDurationSeconds % 3600) / 60);
  const seconds = totalDurationSeconds % 60;

  return (
    <dl className={styles.summary}>
      <div>
        <dt>기간 내 할 일</dt>
        <dd>{totalTodoCount}개</dd>
      </div>

      <div>
        <dt>기간 내 할 일 중 완료</dt>
        <dd>{completedTodoCount}개</dd>
      </div>

      <div>
        <dt>측정 시간</dt>
        <dd>{hours}시간 {minutes}분 {seconds}초</dd>
      </div>
    </dl>
  );
}

export default StatisticsSummary;
