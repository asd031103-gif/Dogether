import { addDays, formatDate, getWeekDates } from "../utils/date";

export const initialCategories = [
  { id: 1, name: "공부" },
  { id: 2, name: "건강" },
  { id: 3, name: "취미" },
  { id: 4, name: "업무" },
  { id: 5, name: "기타" },
];

export const priorityLabels = { high: "높음", medium: "보통", low: "낮음" };

const today = formatDate();

const thisSunday = getWeekDates()[0];
function pastDay(weeksAgo, day) {
  return addDays(thisSunday, -7 * weeksAgo + day);
}

function pastTodo(id, title, date, isCompleted, priority, categoryId) {
  return {
    id,
    userId: 1,
    title,
    dueDate: date,
    isCompleted,
    priority,
    categoryId,
    goalId: null,
    createdAt: `${date}T09:00:00`,
    completedAt: isCompleted ? `${date}T20:00:00` : null,
    allocatedTimeSeconds: 0,
  };
}

export const initialTodos = [
  {
    id: 1,
    userId: 1,
    title: "React 공부하기",
    memo: "useState, props 복습",
    dueDate: today,
    scheduledTime: "10:00",
    isCompleted: true,
    priority: "high",
    categoryId: 1,
    goalId: null,
    createdAt: `${today}T09:00:00`,
    completedAt: `${today}T11:00:00`,
    allocatedTimeSeconds: 0,
  },
  {
    id: 2,
    userId: 1,
    title: "헬스장 가기",
    dueDate: today,
    scheduledTime: "19:00",
    isCompleted: false,
    priority: "medium",
    categoryId: 2,
    goalId: 5,
    createdAt: `${today}T09:05:00`,
    completedAt: null,
    allocatedTimeSeconds: 0,
  },
  {
    id: 3,
    userId: 1,
    title: "데미안 30쪽 읽기",
    dueDate: today,
    isCompleted: false,
    priority: "low",
    categoryId: 3,
    goalId: 6,
    createdAt: `${today}T09:10:00`,
    completedAt: null,
    allocatedTimeSeconds: 0,
  },
  {
    id: 4,
    userId: 1,
    title: "웹프레임워크 과제 제출",
    dueDate: today,
    scheduledTime: "23:00",
    isCompleted: false,
    priority: "high",
    categoryId: 1,
    goalId: null,
    createdAt: `${today}T09:15:00`,
    completedAt: null,
    allocatedTimeSeconds: 3600,
  },
  pastTodo(5, "주간 회고 쓰기", pastDay(1, 1), true, "medium", 4),
  pastTodo(6, "알고리즘 문제 2개", pastDay(1, 3), true, "high", 1),
  pastTodo(7, "영어 단어 50개", pastDay(2, 2), true, "low", 1),
  pastTodo(8, "운동 30분", pastDay(2, 4), false, "medium", 2),
  pastTodo(9, "방 정리하기", pastDay(3, 6), true, "low", 5),
  pastTodo(10, "기말 발표 준비", pastDay(-1, 3), false, "high", 4),
];

export const categoryStyleKeys = {
  1: "study",
  2: "exercise",
  3: "reading",
  4: "project",
  5: "etc",
};

export function getCategoryStyleKey(categoryId) {
  if (categoryId == null) return "etc";
  return categoryStyleKeys[categoryId] || "custom";
}
