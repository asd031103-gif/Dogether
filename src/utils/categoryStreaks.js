import { formatDate } from "./date";

export function getCategoryStreakKey(categoryId) {
  return categoryId === null ? "uncategorized" : String(categoryId);
}


// 전 날짜 계산 함수
function previousDate(dateText) {
  const date = new Date(`${dateText}T00:00:00`);
  date.setDate(date.getDate() - 1);
  return formatDate(date);
}

// 카테고리별 연속 실천 기록 계산 함수
export function calculateCategoryStreaks(
  todos,
  categories,
  today = formatDate()
) {
  const groups = new Map(
    categories.map((category) => [
      category.id,
      {
        categoryId: category.id,
        categoryName: category.name,
        dates: new Set(),
      },
    ])
  );

  for (const todo of todos) {
    if (!todo.isCompleted || !todo.completedAt) continue;

    const completedAt = new Date(todo.completedAt);
    if (Number.isNaN(completedAt.getTime())) continue;

    const date = formatDate(completedAt);
    if (date > today) continue;

    const group = groups.get(todo.categoryId) ?? groups.get(5);
    group.dates.add(date);
  }

  const results = [...groups.values().filter((group)=>group.categoryId !== null)].map((group) => {
    const dates = [...group.dates].sort();

    let longestStreak = 0;
    let consecutiveDays = 0;
    let previous = null;

    for (const date of dates) {
      consecutiveDays =
        previous === previousDate(date) ? consecutiveDays + 1 : 1;

      longestStreak = Math.max(longestStreak, consecutiveDays);
      previous = date;
    }

    let cursor = group.dates.has(today) ? today : previousDate(today);
    let currentStreak = 0;

    while (group.dates.has(cursor)) {
      currentStreak += 1;
      cursor = previousDate(cursor);
    }

    return {
      categoryId: group.categoryId,
      categoryName: group.categoryName,
      currentStreak,
      longestStreak,
      practicedDayCount: dates.length,
      lastPracticedDate: dates.at(-1) ?? null,
      practicedToday: group.dates.has(today),
    };
  });

  // 내림차순 정렬
  return results.sort(
    (a, b) =>
      b.longestStreak - a.longestStreak ||
      b.currentStreak - a.currentStreak ||
      (b.lastPracticedDate ?? "").localeCompare(a.lastPracticedDate ?? "")
  );
}
