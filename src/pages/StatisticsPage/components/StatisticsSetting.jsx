import DateSetting from "./DateSetting";
import StatisticsTypeSelector from "./StatisticsTypeSelector";
import styles from "./StatisticsSetting.module.css";


function StatisticsSetting({
    period,
    selectedDate,
    statisticsType,
    range,
    onChangePeriod,
    onChangeDate,
    onChangeStatisticsType, }) {
    return (

             <div className={styles.settings}>
            
            <DateSetting
                period={period}
                selectedDate={selectedDate}
                onChangePeriod={onChangePeriod}
                onChangeDate={onChangeDate}
            />

            <StatisticsTypeSelector
                value={statisticsType}
                onChange={onChangeStatisticsType}
            />

            <p className={styles.range}>{range.startDate} ~ {range.endDate}</p>
        </div>
   

    )
}

export default StatisticsSetting;