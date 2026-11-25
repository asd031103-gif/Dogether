import { addDays, formatDate } from "./date";

// 주간 열 판정: 그 주(일~토)의 할 일로 ✓·🔥·○ 정하기
// weekStart: 그 주 일요일 "2026-11-22" / todos: 할 일 전체 / today: 오늘 "2026-11-25"
// 돌려주는 값: "done"(✓) | "current"(🔥) | "missed"(✕) | "empty"(○)
// shortcut: Q12 답 전이라 할 일 기준(유빈 안). 태규님이 목표 기준으로 정하면 이 함수 속만 바꾸기
export function getWeekStatus(weekStart, todos, today = formatDate()) {
  const weekEnd = addDays(weekStart, 6); // 토요일

  // 그 주 할 일 = 마감일이 그 주 안에 있는 것 (기간 할 일도 마감 주에만 셈)
  const weekTodos = todos.filter((todo) => weekStart <= todo.dueDate && todo.dueDate <= weekEnd);

  // 1개 이상 있고 전부 완료 → ✓ (이번 주도 다 끝내면 불꽃 대신 ✓ — 명세)
  const isAllDone = weekTodos.length > 0 && weekTodos.every((todo) => todo.isCompleted);
  if (isAllDone) return "done";

  // 이번 주인데 아직 남음 → 🔥
  if (weekStart <= today && today <= weekEnd) return "current";

  // 지난주인데 할 일이 남음 → ✕ (D21)
  if (weekEnd < today && weekTodos.length > 0) return "missed";

  // 할 일 없던 지난주 · 앞으로 올 주 → ○
  return "empty";
}
