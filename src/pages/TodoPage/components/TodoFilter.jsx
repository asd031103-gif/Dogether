import chipStyles from "../../../components/common/ui/Chip.module.css";
import tabStyles from "../../../components/common/ui/Tabs.module.css";
import styles from "./TodoFilter.module.css";

const statusOptions = [
  { value: "all", label: "전체" },
  { value: "incomplete", label: "미완료" },
  { value: "completed", label: "완료" },
];

export default function TodoFilter({
  status,
  onStatusChange,
  counts,
  isImportantOnly,
  onImportantOnlyChange,
}) {
  return (
    <div className={styles.filter}>
      <div className={tabStyles.tabs}>
        <div className={styles.statusTabs}>
          {statusOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`${tabStyles.tab} ${status === option.value ? tabStyles.active : ""}`}
              aria-pressed={status === option.value}
              onClick={() => onStatusChange(option.value)}
            >
              {option.label}
              <span className={tabStyles.count}>{counts[option.value]}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`${chipStyles.chip} ${styles.chipPlace} ${isImportantOnly ? chipStyles.active : ""}`}
          aria-pressed={isImportantOnly}
          onClick={() => onImportantOnlyChange(!isImportantOnly)}
        >
          <span className={styles.highDot} aria-hidden="true" />
          높음만
        </button>
      </div>
    </div>
  );
}
