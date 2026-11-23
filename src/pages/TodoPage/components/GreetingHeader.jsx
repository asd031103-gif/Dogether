import HomeNotifications from "./HomeNotifications";
import styles from "./GreetingHeader.module.css";

export default function GreetingHeader({ displayName }) {
  return (
    <section className={styles.greeting}>
      <div>
        <h1 className={styles.title}>좋은 하루예요, {displayName}님</h1>
        <p className={styles.description}>할 일을, 함께.</p>
      </div>
      <HomeNotifications />
    </section>
  );
}
