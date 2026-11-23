import { useCategories } from "../../../contexts/todoContext"; // 카테고리 목록 (기본 5개 + 사용자가 추가한 것)
import { categoryStyleKeys } from "../../../data/todoData"; // 카테고리 id → 색 이름 (1 → "study")
import styles from "./CategoryLegend.module.css";

// 달력 아래 범례: ● 공부 ● 건강 ... (홈 칩과 같은 색)
export default function CategoryLegend() {
  const categories = useCategories();

  return (
    <ul className={styles.legend}>
      {categories.map((category) => (
        <li key={category.id} className={styles.item}>
          {/* 색 점. 사용자가 추가한 카테고리는 색 이름이 없어서 "기타" 색 */}
          <span className={`${styles.dot} ${styles[categoryStyleKeys[category.id] ?? "etc"]}`} />
          {category.name}
        </li>
      ))}
    </ul>
  );
}
