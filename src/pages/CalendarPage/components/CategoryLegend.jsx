import { useCategories } from "../../../contexts/todoContext";
import { getCategoryStyleKey } from "../../../data/todoData";
import styles from "./CategoryLegend.module.css";

export default function CategoryLegend() {
  const categories = useCategories();

  return (
    <ul className={styles.legend}>
      {categories.map((category) => (
        <li key={category.id} className={styles.item}>
          <span className={`${styles.dot} ${styles[getCategoryStyleKey(category.id)]}`} />
          {category.name}
        </li>
      ))}
    </ul>
  );
}
