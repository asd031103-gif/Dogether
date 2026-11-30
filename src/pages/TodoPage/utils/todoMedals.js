import { addDays } from "../../../utils/date";

function getCompletedTodos(todos) {
  return todos.filter((todo) => todo.isCompleted && todo.completedAt);
}

function getLongestStreak(todos) {
  const days = [];
  const completedTodos = getCompletedTodos(todos);
  for (let i = 0; i < completedTodos.length; i++) {
    const day = completedTodos[i].completedAt.slice(0, 10);
    if (!days.includes(day)) days.push(day);
  }
  days.sort();

  let longest = 0;
  let current = 0;
  for (let i = 0; i < days.length; i++) {
    if (i > 0 && addDays(days[i - 1], 1) === days[i]) {
      current += 1;
    } else {
      current = 1;
    }
    if (current > longest) longest = current;
  }
  return longest;
}

export const todoMedals = [
  {
    id: 101,
    group: "todo",
    isHidden: false,
    name: "첫 완료",
    description: "할 일 1개 완료하기",
    badgeText: "1",
    isEarned: (data) => getCompletedTodos(data.todos).length >= 1,
  },
  {
    id: 102,
    group: "todo",
    isHidden: false,
    name: "7일 연속",
    description: "7일 연속 할 일 완료하기",
    badgeText: "7",
    isEarned: (data) => getLongestStreak(data.todos) >= 7,
  },
  {
    id: 104,
    group: "todo",
    isHidden: false,
    name: "30일 연속",
    description: "30일 연속 할 일 완료하기",
    badgeText: "30",
    isEarned: (data) => getLongestStreak(data.todos) >= 30,
  },
];
