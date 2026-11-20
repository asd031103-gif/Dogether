import Button from "../../../components/common/ui/Button";
import styles from "./TodoFilter.module.css";

const filterOptions = [
  { value: "all", label: "전체" },
  { value: "incomplete", label: "미완료" },
  { value: "completed", label: "완료" },
];

export default function TodoFilter({
  filter,
  onFilterChange,
  isImportantOnly,
  onImportantOnlyChange,
}) {
  return (
    <div className={styles.filter}>
      {filterOptions.map((option) => (
        <Button
          key={option.value}
          variant={filter === option.value ? "primary" : "secondary"}
          aria-pressed={filter === option.value}
          onClick={() => onFilterChange(option.value)}
        >
          {option.label}
        </Button>
      ))}

      <label className={styles.importantOnly}>
        <input
          type="checkbox"
          checked={isImportantOnly}
          onChange={(event) => onImportantOnlyChange(event.target.checked)}
        />
        중요만
      </label>
    </div>
  );
}