function completedGoalCount(goals, getProgress) {
  return goals.filter((goal) => getProgress(goal).progressRate >= 100).length;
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
  { name: "목표 달성 개수", ids: [301, 302, 303] },
  { name: "시간형 목표의 누적 기록", ids: [311, 312, 313] },
  { name: "같이하기 그룹 전원 달성", ids: [314, 315, 316] },
];
