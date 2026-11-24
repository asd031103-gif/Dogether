import Button from "../../../components/common/ui/Button"; // 팀 공통 버튼
import segmentedStyles from "../../../components/common/ui/Segmented.module.css"; // 홈 기간 탭과 같은 모양
import styles from "./CalendarHeader.module.css";

// 보기 탭 (노션 명세 currentView: "day" | "week" | "month"). unit은 화살표 이름표용
const viewTabs = [
  { value: "day", label: "일", unit: "하루" },
  { value: "week", label: "주", unit: "1주" },
  { value: "month", label: "월", unit: "한 달" },
];

// 화살표 아이콘 (‹ ›). direction이 "prev"면 왼쪽, "next"면 오른쪽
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

// 달력 위 머리 (네이버·삼성 캘린더 배치):
// [‹] 2026년 11월 [›] [오늘] ········ [일 | 주 | 월] [+ 추가] (일정·할 일 둘 다 — 창에서 고른다)
// 무엇을 할지는 부모(CalendarPage)가 함수로 넘겨준다
export default function CalendarHeader({ title, currentView, onViewChange, onPrev, onNext, onToday, onAdd }) {
  const unit = viewTabs.find((tab) => tab.value === currentView)?.unit ?? "한 달";

  return (
    <div className={styles.header}>
      <div className={styles.left}>
        {/* ‹ 제목 › 는 붙여서 한 묶음, [오늘]은 조금 띄운다 */}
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
        {/* 일·주·월 보기: 공통 세그먼트 (홈 기간 탭·폼 중요도와 같은 모양) */}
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

        {/* 홈 "할 일 추가"와 같은 모양: 공통 Button text + 더하기 아이콘 */}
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
