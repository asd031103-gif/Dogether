import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { getCategoryStyleKey } from "../../../data/todoData";

function FrequencyChart({ categoryStats }) {
  const hasCompletedTodo = categoryStats.some(
    (stat) => stat.completedTodoCount > 0
  );

  if (!hasCompletedTodo) {
    return <p>선택한 기간의 할 일 중 완료된 항목이 없습니다.</p>;
  }

  return (
    // 이 컴포넌트는 AI를 활용하여 생성한 코드입니다.
    <ResponsiveContainer
      width="100%"
      height={Math.max(240, categoryStats.length * 48)}
      minWidth={0}
    >
      <BarChart
        layout="vertical"
        data={categoryStats}
        margin={{ top: 8, right: 32, bottom: 16, left: 8 }}
        accessibilityLayer
      >
        <CartesianGrid
          horizontal={false}
          stroke="var(--color-border)"
          strokeDasharray="3 3"
        />

        <XAxis
          type="number"
          domain={[0, "auto"]}
          allowDecimals={false}
          tickFormatter={(count) => `${count}개`}
        />

        <YAxis
          type="category"
          dataKey="categoryName"
          width={80}
          tickLine={false}
        />

        <Tooltip
          formatter={(value) => [`${value}개`, "완료된 할 일"]}
        />

        <Bar
          dataKey="completedTodoCount"
          name="완료된 할 일"
          fill="var(--color-secondary)"
          radius={[0, 4, 4, 0]}
          maxBarSize={28}
        >
          {categoryStats.map((stat) => (
            <Cell
              key={stat.categoryName}
              fill={stat.categoryId === null
                ? "var(--color-category-custom-chart)"
                : `var(--color-category-${getCategoryStyleKey(stat.categoryId)}-chart)`}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default FrequencyChart;