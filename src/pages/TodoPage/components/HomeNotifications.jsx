import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./HomeNotifications.module.css";

// 최신순으로 배치한 화면 확인용 예시.
const notifications = [
  { id: "request", text: "사용자 B님이 친구 요청을 보냈어요." },
  { id: "join", text: "사용자 C님이 ‘매일 독서하기’ 목표에 참여했어요." },
  { id: "complete", text: "‘주간 독서’ 목표를 달성했어요." },
];

export default function HomeNotifications() {
  const count = notifications.length;

  function handleKeyDown(event) {
    const disclosure = event.currentTarget;
    if (event.key !== "Escape" || !disclosure.open) return;
    disclosure.open = false;
    disclosure.querySelector("summary").focus();
  }

  return (
    <details className={styles.disclosure} onKeyDown={handleKeyDown}>
      <summary className={styles.trigger} aria-label={`알림 ${count}건`}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.7"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
        </svg>
        {count > 0 && <span className={styles.badge} aria-hidden="true">{count}</span>}
      </summary>
      <section className={`${cardStyles.card} ${styles.panel}`} aria-labelledby="home-notifications-title">
        <h2 id="home-notifications-title" className={styles.title}>알림</h2>
        {count > 0 ? (
          <ul>
            {notifications.map(({ id, text }) => <li key={id} className={styles.item}>{text}</li>)}
          </ul>
        ) : <p className={styles.item}>표시할 알림이 없어요.</p>}
      </section>
    </details>
  );
}
