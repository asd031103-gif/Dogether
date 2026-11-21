import PeriodSelector from "./PeriodSelector";
import DateSelector from "./DateSelector";
import styles from "./StatisticsSetting.module.css";

function DateSetting({
  period,
  selectedDate,
  onChangePeriod,
  onChangeDate,
}) {
  return (
    <div className={styles.dateSettings}>
      <PeriodSelector value={period} onChange={onChangePeriod} />
      <DateSelector value={selectedDate} onChange={onChangeDate} />
    </div>
  );
}

export default DateSetting;