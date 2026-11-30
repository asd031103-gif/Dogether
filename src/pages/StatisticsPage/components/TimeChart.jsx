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

function TimeChart({ categoryStats }) {
  const hasTime = categoryStats.some((stat) => stat.durationSeconds > 0);

  if (!hasTime) {
    return <p>선택한 기간에 측정된 시간이 없습니다.</p>;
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
          tickFormatter={(seconds) =>
            `${Number((seconds / 60).toFixed(1))}분`
          }
        />

        <YAxis
          type="category"
          dataKey="categoryName"
          width={80}
          tickLine={false}
        />

        <Tooltip
          formatter={(value) => {
            const seconds = Number(value);
            const minutes = Math.floor(seconds / 60);
            return [`${minutes}분 ${seconds % 60}초`, "수행 시간"];
          }}
        />

        <Bar
          dataKey="durationSeconds"
          name="수행 시간"
          fill="var(--color-primary)"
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

export default TimeChart;