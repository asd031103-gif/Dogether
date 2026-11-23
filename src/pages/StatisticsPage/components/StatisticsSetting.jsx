import DateSetting from "./DateSetting";
import StatisticsTypeSelector from "./StatisticsTypeSelector";
import styles from "./StatisticsSetting.module.css";


function StatisticsSetting({
    period,
    selectedDate,
    statisticsType,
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
        </div>
   

    )
}

export default StatisticsSetting;