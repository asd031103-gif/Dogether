import styles from "./StatisticsSetting.module.css";

function DateSelector({ value, onChange }) {
  return (
    <label className={styles.field}>
      기준 날짜
      <input
        className={styles.dateInput}
        type="date"
        value={value}
        onChange={(event) => {
          if (event.target.value) {
            onChange(event.target.value);
          }
        }}
      />
    </label>
  );
}

export default DateSelector;