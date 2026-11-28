import { addDays, formatDate, getWeekDates } from "../../../utils/date.js";

function hasCompletedGoals(count) {
  return ({ goals, getProgress }) =>
    goals.filter((goal) => getProgress(goal).progressRate >= 100).length >= count;
}

function completedWeekCount({ goals, getProgress }) {
  const weeks = new Set();
  const today = formatDate();
  for (const goal of goals) {
    if (goal.periodType !== "week" || getProgress(goal).progressRate < 100) continue;
    const start = new Date(`${goal.startDate}T00:00:00`);
    if (!Number.isFinite(start.getTime())) continue;
    const lastDay = goal.endDate < today ? goal.endDate : today;
    let [weekStart, , , , , , weekEnd] = getWeekDates(start);
    while (weekStart <= lastDay) {
      const endDate = weekEnd < lastDay ? weekEnd : lastDay;
      if (getProgress(goal, { startDate: goal.startDate, endDate }).progressRate >= 100) {
        weeks.add(weekStart);
        break;
      }
      weekStart = addDays(weekStart, 7);
      weekEnd = addDays(weekEnd, 7);
    }
  }
  return weeks.size;
}

function linkedTodoCount({ todos, goals }) {
  const owners = new Map(goals.map(({ id, userId }) => [id, userId]));
  return new Set(todos.filter((todo) => {
    if (!todo.isCompleted || !owners.has(todo.goalId)) return false;
    const owner = owners.get(todo.goalId);
    return todo.userId === owner || (owner === 101 && todo.userId === 1);
  }).map(({ id }) => id)).size;
}

function goalTimeSeconds({ goals, getProgress }) {
  return goals.filter(({ type }) => type === "time").reduce((total, goal) =>
    total + Math.round(getProgress(goal).currentAmount * 3600), 0);
}

function milestone(id, name, description, badgeText, getCount, threshold) {
  return {
    id, group: "goal", isHidden: false, name, description, badgeText,
    isEarned: (data) => getCount(data) >= threshold,
  };
}

const groupCount = ({ completedTogetherCount }) => completedTogetherCount;

export const goalMedals = [
  { id: 301, group: "goal", isHidden: false, name: "첫 목표 달성", description: "목표 1개 달성하기", badgeText: "1", isEarned: hasCompletedGoals(1) },
  { id: 302, group: "goal", isHidden: false, name: "목표 3개 달성", description: "목표 3개 달성하기", badgeText: "3", isEarned: hasCompletedGoals(3) },
  { id: 303, group: "goal", isHidden: false, name: "목표 10개 달성", description: "목표 10개 달성하기", badgeText: "10", isEarned: hasCompletedGoals(10) },
  { id: 304, group: "goal", isHidden: false, name: "이어진 발자국", description: "목표 5개 달성하기", badgeText: "5", isEarned: hasCompletedGoals(5) },
  milestone(305, "첫 새싹", "주간 목표를 1주에 달성하기", "1주", completedWeekCount, 1),
  milestone(306, "한 송이 꽃", "주간 목표를 서로 다른 3주에 달성하기", "3주", completedWeekCount, 3),
  milestone(307, "나의 정원", "주간 목표를 서로 다른 6주에 달성하기", "6주", completedWeekCount, 6),
  milestone(308, "첫 지도 조각", "목표에 연결한 할 일 3개 완료하기", "3", linkedTodoCount, 3),
  milestone(309, "펼쳐진 지도", "목표에 연결한 할 일 10개 완료하기", "10", linkedTodoCount, 10),
  milestone(310, "완성된 지도", "목표에 연결한 할 일 25개 완료하기", "25", linkedTodoCount, 25),
  milestone(311, "첫 모래알", "시간형 목표에 총 1시간 기록하기", "1h", goalTimeSeconds, 3600),
  milestone(312, "쌓인 시간", "시간형 목표에 총 5시간 기록하기", "5h", goalTimeSeconds, 18000),
  milestone(313, "가득 찬 시간", "시간형 목표에 총 15시간 기록하기", "15h", goalTimeSeconds, 54000),
  milestone(314, "나란히 첫걸음", "같이하기 그룹 1개에서 전원 달성하기", "1", groupCount, 1),
  milestone(315, "함께 걷는 길", "같이하기 그룹 3개에서 전원 달성하기", "3", groupCount, 3),
  milestone(316, "함께 넘은 결승선", "같이하기 그룹 5개에서 전원 달성하기", "5", groupCount, 5),
];
