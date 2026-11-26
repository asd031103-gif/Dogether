
import StatisticsSetting from "./components/StatisticsSetting";
import StatisticsDisplay from "./components/StatisticsDisplay";
import StreakStatistics from "./components/StreakStatistics";
import styles from "./StatisticsPage.module.css";

import { useState } from "react";

import { useCategories, useTodos } from "../../contexts/todoContext";
import { formatDate } from "../../utils/date";
import { getUserTimerRecords, loadTimerRecords } from "../../utils/timerRecords";
import { useSocial } from "../../contexts/socialContext";
import { getStatisticsRange, calculateStatistics, } from "../../utils/statistics";
import { calculateCategoryStreaks, getCategoryStreakKey } from "../../utils/categoryStreaks";

/* 집계 기준

주간은 월요일부터 일요일, 월간은 해당 월의 첫날부터 마지막 날.
Todo 개수는 dueDate가 조회 기간에 포함되는 Todo로 계산하고, 그중 완료된 개수를 표시.
측정 시간은 startedAt을 로컬 날짜로 변환해 조회 기간에 포함되는 기록을 합산. 날짜를 넘긴 기록도 시작 날짜에 전체 시간을 배정.
독립 타이머와 삭제된 Todo의 기록도 총 측정 시간에 포함.

*/

export default function StatisticsPage() {
  const { todos: allTodos } = useTodos();
  const { currentUserId } = useSocial();
  const todos = allTodos.filter((todo) => todo.userId === currentUserId);
  const categories = useCategories();

  const [period, setPeriod] = useState("week");
  const [selectedDate, setSelectedDate] = useState(() => formatDate());
  const [statisticsType, setStatisticsType] = useState("time");
  const [selectedStreakKey, setSelectedStreakKey] = useState("");

  const [{ timeRecords: allTimeRecords, loadError }] = useState(() => {
    try {
      return { timeRecords: loadTimerRecords(), loadError: false };
    } catch {
      return { timeRecords: [], loadError: true };
    }
  });

  const timeRecords = getUserTimerRecords(allTimeRecords, currentUserId);
  const range = getStatisticsRange(period, selectedDate);
  const statisticsData = calculateStatistics(todos, timeRecords, range, categories);
  const streakItems = calculateCategoryStreaks(todos, categories);


  const selectedStreak =
    streakItems.find(
      (item) => getCategoryStreakKey(item.categoryId) === selectedStreakKey
    ) ?? streakItems[0];

  const activeStreakKey = selectedStreak
    ? getCategoryStreakKey(selectedStreak.categoryId)
    : "";

  return (
    <section className={styles.page}>
      <div className={styles.head}>

        <div className={styles.mainColumn}>
          <StatisticsSetting
            period={period}
            selectedDate={selectedDate}
            statisticsType={statisticsType}
            onChangePeriod={setPeriod}
            onChangeDate={setSelectedDate}
            onChangeStatisticsType={setStatisticsType}
          />

          {loadError ? (
            <p className={styles.error} role="alert">시간 기록을 불러오지 못했습니다.</p>
          ) : (
            <StatisticsDisplay statisticsType={statisticsType} statisticsData={statisticsData} />
          )}
        </div>

        <StreakStatistics
          items={streakItems}
          selectedKey={activeStreakKey}
          selectedItem={selectedStreak}
          onSelectCategory={setSelectedStreakKey}
        />
      </div>

      <p className={styles.range}>{range.startDate} ~ {range.endDate}</p>

    </section>
  );
}
