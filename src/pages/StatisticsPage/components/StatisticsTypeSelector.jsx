import Select from "../../../components/common/ui/Select";
import styles from "./StatisticsSetting.module.css";

const options = [
  { value: "time", label: "수행 시간" },
  { value: "frequency", label: "완료 빈도수" },
];

function StatisticsTypeSelector({ value, onChange }) {
  return (
    <label className={styles.field}>
      집계 기준
      <Select options={options} value={value} onChange={onChange} />
    </label>
  );
}

export default StatisticsTypeSelector;