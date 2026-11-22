export function getGoalAchievements(myGoals, togetherGroups, getProgress) {
  const completedGoals = myGoals.filter((goal) => getProgress(goal).progressRate === 100);
  const completedGroups = togetherGroups.filter(({ participants }) =>
    participants.length > 1 && participants.every(({ progressRate }) => progressRate === 100)
  );

  return {
    completedGoals,
    completedGroups,
    medals: [
      { id: "first", title: "첫 목표 달성", earned: completedGoals.length > 0 },
      { id: "weekly", title: "주간 목표 달성", earned: completedGoals.some(({ periodType }) => periodType === "week") },
      { id: "together", title: "함께 달성", earned: completedGroups.length > 0 },
    ],
  };
}
