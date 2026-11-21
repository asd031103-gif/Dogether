import { formatDate } from "../utils/date";

// 카테고리 5종 (Todo 기능이 관리, 다른 기능은 읽기만)
export const initialCategories = [
  { id: 1, name: "공부" },
  { id: 2, name: "운동" },
  { id: 3, name: "독서" },
  { id: 4, name: "프로젝트" },
  { id: 5, name: "기타" },
];

// 중요도 값 → 화면에 보일 이름
export const priorityLabels = { high: "높음", medium: "보통", low: "낮음" };

const today = formatDate();

// 처음 실행할 때 보여줄 예시 Todo (오늘 날짜로 생성)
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

// 카테고리 id → 칩 색 이름 (TodoItem.module.css의 .study 등). 이름이 바뀌어도 id로 연결 (명세)
export const categoryStyleKeys = {
  1: "study",
  2: "exercise",
  3: "reading",
  4: "project",
  5: "etc",
};
