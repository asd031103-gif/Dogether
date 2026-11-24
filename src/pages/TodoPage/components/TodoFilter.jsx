import chipStyles from "../../../components/common/ui/Chip.module.css";
import tabStyles from "../../../components/common/ui/Tabs.module.css";
import styles from "./TodoFilter.module.css";

const statusOptions = [
  { value: "all", label: "전체" },
  { value: "incomplete", label: "미완료" },
  { value: "completed", label: "완료" },
];

// 상태 탭 = 공통 밑줄 탭(Tabs.module.css, 추가된 버튼 디자인), 높음만 = 공통 알약 버튼(Chip.module.css, 원래 모양)
// "높음만": 할 일 줄의 중요도 글자 "높음"과 같은 말·같은 빨간색 (예전 "☆ 중요만"은 별표 기능처럼 보여서 바꿈, D20)
export default function TodoFilter({
  status,
  onStatusChange,
  counts,
  isImportantOnly,
  onImportantOnlyChange,
}) {
  return (
    <div className={styles.filter}>
      {/* 상태 밑줄 탭(개수 포함) + 오른쪽 "높음만" 칩 */}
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
