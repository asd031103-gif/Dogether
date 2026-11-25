import TimeChart from "./TimeChart";
import FrequencyChart from "./FrequencyChart";
import DailyTrendChart from "./DailyTrendChart";
import styles from "./StatisticsDisplay.module.css";

function StatisticsChart({ statisticsType, statisticsData }) {
    const isTime = statisticsType === "time";

    return (
        <>
        <div className={styles.charts}>
            <section className={styles.chart}>
                <h2>
                    {statisticsType === "time"
                        ? "카테고리별 수행 시간"
                        : "카테고리별 완료 빈도"}
                </h2>

                {isTime ? (
                    <TimeChart categoryStats={statisticsData.categoryStats} />
                ) : (
                    <FrequencyChart categoryStats={statisticsData.categoryStats} />
                )}
            </section>
            <section className={styles.chart}>
                <h2>
                    {isTime ? "날짜별 수행 시간" : "날짜별 완료 빈도"}
                </h2>

                <DailyTrendChart
                    statisticsType={statisticsType}
                    dailyStats={statisticsData.dailyStats}
                />
            </section>
        </div>
        </>
    );
}

export default StatisticsChart;
