import Button from "../../../components/common/ui/Button";
import segmentedStyles from "../../../components/common/ui/Segmented.module.css";
import styles from "./CalendarHeader.module.css";

const viewTabs = [
  { value: "day", label: "일", unit: "하루" },
  { value: "week", label: "주", unit: "1주" },
  { value: "month", label: "월", unit: "한 달" },
];

export function ChevronIcon({ direction }) {
  return (
    <svg className={styles.icon} viewBox="0 0 20 20" aria-hidden="true">
      <path
        d={direction === "prev" ? "M12 5l-5 5 5 5" : "M8 5l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CalendarHeader({ title, currentView, onViewChange, onPrev, onNext, onToday, onAdd }) {
  const currentTab = viewTabs.find((tab) => tab.value === currentView);
  const unit = currentTab ? currentTab.unit : "한 달";

  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <div className={styles.nav}>
          <button type="button" className={styles.arrow} onClick={onPrev} aria-label={`이전 ${unit}`}>
            <ChevronIcon direction="prev" />
          </button>
          <h2 className={styles.title}>{title}</h2>
          <button type="button" className={styles.arrow} onClick={onNext} aria-label={`다음 ${unit}`}>
            <ChevronIcon direction="next" />
          </button>
        </div>
        <Button variant="secondary" onClick={onToday}>
          오늘
        </Button>
      </div>

      <div className={styles.right}>
        <div className={segmentedStyles.segmented} role="group" aria-label="보기">
          {viewTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`${segmentedStyles.segment} ${currentView === tab.value ? segmentedStyles.active : ""}`}
              aria-pressed={currentView === tab.value}
              onClick={() => onViewChange(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Button variant="text" onClick={onAdd} aria-label="일정·할 일 추가">
          <span className={styles.addLabel}>
            <svg className={styles.icon} viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            추가
          </span>
        </Button>
      </div>
    </div>
  );
}
