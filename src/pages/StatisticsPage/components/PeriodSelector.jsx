import Select from "../../../components/common/ui/Select";
import styles from "./StatisticsSetting.module.css";

const options = [
    { value: "day", label: "일간" },
    { value: "week", label: "주간" },
    { value: "month", label: "월간" },
];

function PeriodSelector({ value, onChange }) {
    return (
        <label className={styles.field}>
            조회 기간
            <Select options={options} value={value} onChange={onChange} />
        </label>
    );
}

export default PeriodSelector;