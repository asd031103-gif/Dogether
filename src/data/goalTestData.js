export const mockTodos = [
  {
    id: 1,
    userId: 101,
    goalId: 1,
    isCompleted: true,
    completedAt: "2026-10-20T12:00:00",
  },
  {
    id: 2,
    userId: 101,
    goalId: 1,
    isCompleted: true,
    completedAt: "2026-10-21T12:00:00",
  },
  {
    id: 3,
    userId: 101,
    goalId: 1,
    isCompleted: false,
    completedAt: null,
  },
  {
    id: 4,
    userId: 101,
    goalId: 2,
    isCompleted: false,
    completedAt: null,
  },
];

export const mockGoalContributions = [
  { goalId: 1, todoId: 1, amount: 1 },
  { goalId: 1, todoId: 2, amount: 1 },
  { goalId: 1, todoId: 3, amount: 1 },
];

export const mockTimeRecords = [
  {
    id: 1,
    todoId: 4,
    durationSeconds: 3600,
    startedAt: "2026-10-20T10:00:00",
  },
  {
    id: 2,
    todoId: 4,
    durationSeconds: 1800,
    startedAt: "2026-10-21T10:00:00",
  },
];
