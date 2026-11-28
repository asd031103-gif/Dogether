function hasCompletedGoals(count) {
  return ({ goals, getProgress }) =>
    goals.filter((goal) => getProgress(goal).progressRate >= 100).length >= count;
}

export const goalMedals = [
  { id: 301, group: "goal", isHidden: false, name: "첫 목표 달성", description: "목표 1개 달성하기", badgeText: "1", isEarned: hasCompletedGoals(1) },
  { id: 302, group: "goal", isHidden: false, name: "목표 3개 달성", description: "목표 3개 달성하기", badgeText: "3", isEarned: hasCompletedGoals(3) },
  { id: 303, group: "goal", isHidden: false, name: "목표 10개 달성", description: "목표 10개 달성하기", badgeText: "10", isEarned: hasCompletedGoals(10) },
];
