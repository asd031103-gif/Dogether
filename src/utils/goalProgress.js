export const calculateGoalProgress = (
  goal,
  todos,
  goalContributions,
  timeRecords,
) => {
  let currentAmount = 0;

  if (goal.type === "quantity") {
    currentAmount = goalContributions
      .filter((item) => item.goalId === goal.id)
      .filter((item) => {
        const todo = todos.find((todo) => todo.id === item.todoId);

        return (
          todo &&
          todo.userId === goal.userId &&
          todo.isCompleted &&
          todo.completedAt &&
          todo.completedAt.slice(0, 10) >= goal.startDate &&
          todo.completedAt.slice(0, 10) <= goal.endDate
        );
      })
      .reduce((sum, item) => sum + item.amount, 0);
  }

  if (goal.type === "time") {
    currentAmount =
      timeRecords
        .filter((record) => {
          const todo = todos.find((todo) => todo.id === record.todoId);

          return (
            todo &&
            todo.userId === goal.userId &&
            todo.goalId === goal.id &&
            record.startedAt.slice(0, 10) >= goal.startDate &&
            record.startedAt.slice(0, 10) <= goal.endDate
          );
        })
        .reduce((sum, record) => sum + record.durationSeconds, 0) / 3600;
  }

  const progressRate =
    goal.targetAmount > 0 ? (currentAmount / goal.targetAmount) * 100 : 0;

  return {
    goalId: goal.id,
    currentAmount,
    targetAmount: goal.targetAmount,
    progressRate: Math.min(progressRate, 100),
  };
};
