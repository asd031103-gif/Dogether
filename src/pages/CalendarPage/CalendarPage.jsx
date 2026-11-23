import cardStyles from "../../components/common/ui/Card.module.css"; // 팀 공통 카드 모양
import styles from "./CalendarPage.module.css"; // 이 페이지 전용 CSS

// 캘린더 페이지: 왼쪽 달력 카드 + 오른쪽 날짜 패널 카드
export default function CalendarPage() {
  return (
    <div className={styles.page}>
      <div className={styles.columns}>
        {/* 왼쪽: 월 달력·범례 들어갈 자리 */}
        <section className={cardStyles.card}>달력 자리</section>
        {/* 오른쪽: 선택한 날짜 패널 들어갈 자리 */}
        <aside className={cardStyles.card}>날짜 패널 자리</aside>
      </div>
    </div>
  );
}