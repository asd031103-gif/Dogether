import HomeNotifications from "./HomeNotifications";
import RewardSummary from "./RewardSummary";
import styles from "./GreetingHeader.module.css";

export default function GreetingHeader({ displayName }) {
  return (
    <section className={styles.greeting}>
      <div>
        <h1 className={styles.title}>
          오늘도 함께해요, {displayName}님
        </h1>
        <p className={styles.description}>할 일을, 함께.</p>
      </div>

      {/* 2026-11-26 오른쪽: 등급·메달 (알림 종은 태규님이 이 칸 안에 추가 예정) */}
      <div className={styles.side}>
        <RewardSummary />
      </div>
    </section>
  );
}
