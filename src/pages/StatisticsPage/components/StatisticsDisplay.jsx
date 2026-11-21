import StatisticsSummary from "./StatisticsSummary";
import StatisticsChart from "./StatisticsChart";
import styles from "./StatisticsDisplay.module.css";

function StatisticsDisplay({ statisticsType, statisticsData }) {
    return (
        <section className={styles.display}>
            <h2>기간 요약</h2>
            <StatisticsSummary {...statisticsData} />

            <StatisticsChart
                statisticsType={statisticsType}
                statisticsData={statisticsData}
            />
        </section>
    );
}

export default StatisticsDisplay;
