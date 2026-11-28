import { addDays, formatDate, getWeekDates } from "../../../utils/date.js";

function completedGoalCount(goals, getProgress) {
  return goals.filter((goal) => getProgress(goal).progressRate >= 100).length;
}

function completedWeekCount(goals, getProgress) {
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

function linkedTodoCount(todos, goals) {
  const owners = new Map(goals.map(({ id, userId }) => [id, userId]));
  return new Set(todos.filter((todo) => {
    if (!todo.isCompleted || !owners.has(todo.goalId)) return false;
    const owner = owners.get(todo.goalId);
    return todo.userId === owner || (owner === 101 && todo.userId === 1);
  }).map(({ id }) => id)).size;
}

function goalTimeSeconds(goals, getProgress) {
  return goals.filter(({ type }) => type === "time").reduce((total, goal) =>
    total + Math.round(getProgress(goal).currentAmount * 3600), 0);
}

export const goalMedals = [
  {
    id: 301,
    group: "goal",
    isHidden: false,
    name: "첫 목표 달성",
    description: "목표 1개 달성하기",
    badgeText: "1",
    isEarned: ({ goals, getProgress }) => completedGoalCount(goals, getProgress) >= 1,
  },
  {
    id: 302,
    group: "goal",
    isHidden: false,
    name: "목표 3개 달성",
    description: "목표 3개 달성하기",
    badgeText: "3",
    isEarned: ({ goals, getProgress }) => completedGoalCount(goals, getProgress) >= 3,
  },
  {
    id: 303,
    group: "goal",
    isHidden: false,
    name: "목표 10개 달성",
    description: "목표 10개 달성하기",
    badgeText: "10",
    isEarned: ({ goals, getProgress }) => completedGoalCount(goals, getProgress) >= 10,
  },
  {
    id: 304,
    group: "goal",
    isHidden: false,
    name: "목표 5개 달성",
    description: "목표 5개 달성하기",
    badgeText: "5",
    isEarned: ({ goals, getProgress }) => completedGoalCount(goals, getProgress) >= 5,
  },
  {
    id: 305,
    group: "goal",
    isHidden: false,
    name: "주간 목표 1주 달성",
    description: "한 주에 주간 목표 1개 이상 달성하기",
    badgeText: "1주",
    isEarned: ({ goals, getProgress }) => completedWeekCount(goals, getProgress) >= 1,
  },
  {
    id: 306,
    group: "goal",
    isHidden: false,
    name: "주간 목표 3주 달성",
    description: "주간 목표를 서로 다른 3주에 달성하기",
    badgeText: "3주",
    isEarned: ({ goals, getProgress }) => completedWeekCount(goals, getProgress) >= 3,
  },
  {
    id: 307,
    group: "goal",
    isHidden: false,
    name: "주간 목표 6주 달성",
    description: "주간 목표를 서로 다른 6주에 달성하기",
    badgeText: "6주",
    isEarned: ({ goals, getProgress }) => completedWeekCount(goals, getProgress) >= 6,
  },
  {
    id: 308,
    group: "goal",
    isHidden: false,
    name: "연결 할 일 3개 완료",
    description: "목표에 연결한 할 일 3개 완료하기",
    badgeText: "3",
    isEarned: ({ todos, goals }) => linkedTodoCount(todos, goals) >= 3,
  },
  {
    id: 309,
    group: "goal",
    isHidden: false,
    name: "연결 할 일 10개 완료",
    description: "목표에 연결한 할 일 10개 완료하기",
    badgeText: "10",
    isEarned: ({ todos, goals }) => linkedTodoCount(todos, goals) >= 10,
  },
  {
    id: 310,
    group: "goal",
    isHidden: false,
    name: "연결 할 일 25개 완료",
    description: "목표에 연결한 할 일 25개 완료하기",
    badgeText: "25",
    isEarned: ({ todos, goals }) => linkedTodoCount(todos, goals) >= 25,
  },
  {
    id: 311,
    group: "goal",
    isHidden: false,
    name: "목표 누적 1시간",
    description: "시간형 목표에 총 1시간 기록하기",
    badgeText: "1h",
    isEarned: ({ goals, getProgress }) => goalTimeSeconds(goals, getProgress) >= 60 * 60,
  },
  {
    id: 312,
    group: "goal",
    isHidden: false,
    name: "목표 누적 5시간",
    description: "시간형 목표에 총 5시간 기록하기",
    badgeText: "5h",
    isEarned: ({ goals, getProgress }) => goalTimeSeconds(goals, getProgress) >= 5 * 60 * 60,
  },
  {
    id: 313,
    group: "goal",
    isHidden: false,
    name: "목표 누적 15시간",
    description: "시간형 목표에 총 15시간 기록하기",
    badgeText: "15h",
    isEarned: ({ goals, getProgress }) => goalTimeSeconds(goals, getProgress) >= 15 * 60 * 60,
  },
  {
    id: 314,
    group: "goal",
    isHidden: false,
    name: "같이하기 1개 달성",
    description: "같이하기 그룹 1개에서 마감일까지 전원 달성하기",
    badgeText: "1",
    isEarned: ({ completedTogetherCount }) => completedTogetherCount >= 1,
  },
  {
    id: 315,
    group: "goal",
    isHidden: false,
    name: "같이하기 3개 달성",
    description: "같이하기 그룹 3개에서 마감일까지 전원 달성하기",
    badgeText: "3",
    isEarned: ({ completedTogetherCount }) => completedTogetherCount >= 3,
  },
  {
    id: 316,
    group: "goal",
    isHidden: false,
    name: "같이하기 5개 달성",
    description: "같이하기 그룹 5개에서 마감일까지 전원 달성하기",
    badgeText: "5",
    isEarned: ({ completedTogetherCount }) => completedTogetherCount >= 5,
  },
];

export const goalMedalSeries = [
  { name: "목표 달성 개수", ids: [301, 304, 303] },
  { name: "주간 목표 달성 주 수", ids: [305, 306, 307] },
  { name: "목표에 연결한 할 일 완료", ids: [308, 309, 310] },
  { name: "시간형 목표의 누적 기록", ids: [311, 312, 313] },
  { name: "같이하기 그룹 전원 달성", ids: [314, 315, 316] },
  { name: "목표 달성 추가 단계", ids: [302] },
];
