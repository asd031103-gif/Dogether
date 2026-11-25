import BestStreak from "./BestStreak";
import CategoryStreakSelector from "./CategoryStreakSelector";
import CategoryStreakDetail from "./CategoryStreakDetail";
import styles from "./StreakStatistics.module.css";

function StreakStatistics({
  items,
  selectedKey,
  selectedItem,
  onSelectCategory,
}) {
  return (
    <section className={styles.section}>
      <h2>카테고리별 연속 실천</h2>

      <BestStreak item={items[0]} />

      <CategoryStreakSelector
        items={items}
        value={selectedKey}
        onChange={onSelectCategory}
      />

      <CategoryStreakDetail item={selectedItem} />
    </section>
  );
}

export default StreakStatistics;