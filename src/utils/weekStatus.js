import { addDays, formatDate } from "./date";

// 주간 달성 상태
export function getWeekStatus(weekStart, todos, today = formatDate()) {
  const weekEnd = addDays(weekStart, 6);

  const weekTodos = todos.filter((todo) => weekStart <= todo.dueDate && todo.dueDate <= weekEnd);

  const isAllDone = weekTodos.length > 0 && weekTodos.filter((todo) => !todo.isCompleted).length === 0;
  if (isAllDone) return "done";

  if (weekStart <= today && today <= weekEnd) return "current";

  if (weekEnd < today && weekTodos.length > 0) return "missed";

  return "empty";
}
