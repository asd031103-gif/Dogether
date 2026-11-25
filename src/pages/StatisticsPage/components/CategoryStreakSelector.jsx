import Select from "../../../components/common/ui/Select";

// 카테고리 id 문자열로 리턴
export function getCategoryStreakKey(categoryId) {
  return categoryId === null ? "uncategorized" : String(categoryId);
}

function CategoryStreakSelector({ items, value, onChange }) {
  const options = items.map((item) => ({
    value: getCategoryStreakKey(item.categoryId),
    label: item.categoryName,
  }));

  return (
    <label>
      카테고리{" "}
      <Select options={options} value={value} onChange={onChange} />
    </label>
  );
}

export default CategoryStreakSelector;