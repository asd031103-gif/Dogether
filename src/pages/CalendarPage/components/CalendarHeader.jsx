import Button from "../../../components/common/ui/Button"; // 팀 공통 버튼
import styles from "./CalendarHeader.module.css";

// 달력 위 머리: [2026년 11월] [‹] [›] ······ [오늘]
// 무엇을 할지는 부모(CalendarPage)가 함수로 넘겨준다
export default function CalendarHeader({ title, onPrev, onNext, onToday }) {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={styles.arrow} onClick={onPrev} aria-label="이전 달">‹</button>
        <button type="button" className={styles.arrow} onClick={onNext} aria-label="다음 달">›</button>
      </div>
      <Button variant="secondary" onClick={onToday}>오늘</Button>
    </div>
  );
}