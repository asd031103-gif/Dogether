import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function DailyTrendChart({ statisticsType, dailyStats }) {
  const isTime = statisticsType === "time";
  const dataKey = isTime ? "durationSeconds" : "completedTodoCount";
  const hasData = dailyStats.some((day) => day[dataKey] > 0);

  if (!hasData) {
    return <p>선택한 기간에 표시할 기록이 없습니다.</p>;
  }

  return (
    // 이 컴포넌트는 AI를 활용하여 생성한 코드입니다.
    <ResponsiveContainer width="100%" height={280} minWidth={0}>
      <LineChart
        data={dailyStats}
        margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
        accessibilityLayer
      >
        <CartesianGrid
          stroke="var(--color-border)"
          strokeDasharray="3 3"
        />

        <XAxis
          dataKey="date"
          tickFormatter={(date) => date.slice(5).replace("-", "/")}
          minTickGap={24}
          padding={{ left: 16, right: 16 }}
        />

        <YAxis
          domain={[0, "auto"]}
          allowDecimals={isTime}
          tickFormatter={(value) =>
            isTime
              ? `${Number((value / 60).toFixed(1))}분`
              : `${value}개`
          }
          width={64}
        />

        <Tooltip
          formatter={(value) => {
            const amount = Number(value);

            if (isTime) {
              const minutes = Math.floor(amount / 60);
              return [`${minutes}분 ${amount % 60}초`, "수행 시간"];
            }

            return [`${amount}개`, "완료된 할 일"];
          }}
        />

        <Line
          type="linear"
          dataKey={dataKey}
          name={isTime ? "수행 시간" : "완료된 할 일"}
          stroke={
            isTime
              ? "var(--color-primary)"
              : "var(--color-secondary)"
          }
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default DailyTrendChart;