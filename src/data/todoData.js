import { formatDate } from "../utils/date";

export const initialCategories = [
  { id: 1, name: "공부" },
  { id: 2, name: "건강" },
  { id: 3, name: "취미" },
  { id: 4, name: "업무" },
  { id: 5, name: "기타" },
];

export const priorityLabels = { high: "높음", medium: "보통", low: "낮음" };

const today = formatDate();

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
    goalId: null,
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
    goalId: null,
    createdAt: `${today}T09:10:00`,
    completedAt: null,
    allocatedTimeSeconds: 0,
  },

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
