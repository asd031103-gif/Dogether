import { formatDate } from "./date.js";

export function calculateGoalProgress(goal, todos, timeRecords, period = goal, goalRecords = []) {
  const startDate = goal.startDate > period.startDate ? goal.startDate : period.startDate;
  const endDate = goal.endDate < period.endDate ? goal.endDate : period.endDate;
  const inPeriod = (date) => date >= startDate && date <= endDate;

  // 사용자 A의 기존 Todo에는 초기 구현의 사용자 ID 1이 저장되어 있다.
  const linkedTodos = todos.filter((todo) =>
    todo.goalId === goal.id &&
    (todo.userId === goal.userId || (goal.userId === 101 && todo.userId === 1))
  );

  const linkedIds = new Set(linkedTodos.map((todo) => todo.id));

  const recordedAmount = goal.type === "quantity" ? goalRecords.reduce((sum, record) =>
    record.goalId === goal.id && record.userId === goal.userId &&
    inPeriod(record.recordedAt?.slice(0, 10)) &&
    Number.isFinite(record.amount) && record.amount > 0
      ? sum + record.amount
      : sum, 0) : 0;
  
  const currentAmount = goal.type === "time"
    ? timeRecords.reduce((seconds, record) => {
      if (!linkedIds.has(record.todoId) || !Number.isFinite(record.durationSeconds) ||
        record.durationSeconds <= 0) return seconds;
      const start = new Date(record.startedAt);
      return !Number.isNaN(start.getTime()) && inPeriod(formatDate(start))
        ? seconds + record.durationSeconds
        : seconds;
    }, 0) / 3600
    : linkedTodos.reduce((amount, todo) => {
      const contribution = Number(todo.goalAmount ?? 1);
      return todo.isCompleted && inPeriod(todo.completedAt?.slice(0, 10)) &&
        Number.isFinite(contribution) && contribution > 0
        ? amount + contribution
        : amount;
    }, recordedAmount);

  return {
    goalId: goal.id,
    currentAmount,
    targetAmount: goal.targetAmount,
    progressRate: goal.targetAmount > 0 ? Math.min(currentAmount / goal.targetAmount * 100, 100) : 0,
  };
}
