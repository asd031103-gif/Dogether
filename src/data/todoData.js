import { formatDate } from "../utils/date";

// 기본 카테고리 5종 (Todo 기능이 관리, 다른 기능은 읽기만). 사용자가 추가한 것은 TodoProvider가 저장
// 2026-11-21 팀 확정(Q4): 넓은 영역으로 이름 변경. id는 그대로라 색·기존 할 일 연결이 유지된다
// (예전 이름: 2 운동, 3 독서, 4 프로젝트)
export const initialCategories = [
  { id: 1, name: "공부" }, // 수업·과제·시험·자격증
  { id: 2, name: "건강" }, // 운동·식단·병원·수면
  { id: 3, name: "취미" }, // 독서·영화·악기
  { id: 4, name: "업무" }, // 팀플·프로젝트·알바·동아리
  { id: 5, name: "기타" }, // 생활 등 나머지 (카테고리 없는 할 일도 "기타"로 보임)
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

// 카테고리 id → 색 이름. 카테고리 없음(null) = "기타" 색, 사용자가 추가한 카테고리 = 회색 "custom"
export function getCategoryStyleKey(categoryId) {
  if (categoryId == null) return "etc";
  return categoryStyleKeys[categoryId] ?? "custom";
}
