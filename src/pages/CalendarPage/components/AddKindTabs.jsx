import segmentedStyles from "../../../components/common/ui/Segmented.module.css";
import styles from "./AddKindTabs.module.css";

const kindOptions = [
  { value: "event", label: "일정" },
  { value: "todo", label: "할 일" },
];

export default function AddKindTabs({ value, onChange }) {
  return (
    <div className={styles.place}>
      <div className={segmentedStyles.segmented} role="group" aria-label="추가할 종류">
        {kindOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${segmentedStyles.segment} ${value === option.value ? segmentedStyles.active : ""}`}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
