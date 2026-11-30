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

      <div className={styles.side}>
        <RewardSummary />
        <HomeNotifications />
      </div>
    </section>
  );
}
