import TimeChart from "./TimeChart";
import FrequencyChart from "./FrequencyChart";
import styles from "./StatisticsDisplay.module.css";

function StatisticsChart({ statisticsType, statisticsData }) {
    return (
        <section className={styles.chart}>
            <h2>
                {statisticsType === "time"
                    ? "카테고리별 수행 시간"
                    : "카테고리별 완료 빈도"}
            </h2>

            {statisticsType === "time" ? (
                <TimeChart categoryStats={statisticsData.categoryStats} />
            ) : (
                <FrequencyChart categoryStats={statisticsData.categoryStats} />
            )}
        </section>
    );
}

export default StatisticsChart;
