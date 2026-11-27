import Select from "../../../components/common/ui/Select";

import { getCategoryStreakKey } from "../../../utils/categoryStreaks";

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
