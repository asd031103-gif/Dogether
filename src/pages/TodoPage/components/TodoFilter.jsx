import chipStyles from "../../../components/common/ui/Chip.module.css";
import tabStyles from "../../../components/common/ui/Tabs.module.css";
import styles from "./TodoFilter.module.css";

const statusOptions = [
  { value: "all", label: "전체" },
  { value: "incomplete", label: "미완료" },
  { value: "completed", label: "완료" },
];

// 중요만 별: 꺼지면 빈 별, 켜지면 채운 별 (글자색을 따라감)
function StarIcon({ filled }) {
  return (
    <svg className={styles.starIcon} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 1.75l1.9 3.85 4.25.62-3.08 3 .73 4.23L8 11.45l-3.8 2 .73-4.23-3.08-3 4.25-.62z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 상태 탭 = 공통 밑줄 탭(Tabs.module.css, 추가된 버튼 디자인), 중요만 = 공통 알약 버튼(Chip.module.css, 원래 모양)
export default function TodoFilter({
  status,
  onStatusChange,
  counts,
  isImportantOnly,
  onImportantOnlyChange,
}) {
  return (
    <div className={styles.filter}>
      {/* 상태 밑줄 탭(개수 포함) + 오른쪽 "중요만" 칩 */}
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
          <StarIcon filled={isImportantOnly} />
          중요만
        </button>
      </div>
    </div>
  );
}
