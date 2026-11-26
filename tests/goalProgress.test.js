import test from "node:test";
import assert from "node:assert/strict";
import { calculateGoalProgress } from "../src/utils/goalProgress.js";

const goal = {
  id: "goal",
  userId: 101,
  type: "quantity",
  startDate: "2026-11-01",
  endDate: "2026-11-30",
  targetAmount: 3,
};

test("counts linked, completed Todos within the requested week", () => {
  const linked = { id: 1, userId: 1, goalId: goal.id, isCompleted: true, completedAt: "2026-11-22T00:00:00" };
  const todos = [
    linked,
    { ...linked, id: 2, goalAmount: 2, completedAt: "2026-11-16T23:59:59" },
    { ...linked, id: 3, completedAt: "2026-11-15T23:59:59" },
    { ...linked, id: 4, isCompleted: false },
    { ...linked, id: 5, goalId: null },
    { ...linked, id: 6, userId: 102 },
  ];
  const period = { startDate: "2026-11-16", endDate: "2026-11-22" };
  const progress = calculateGoalProgress(goal, todos, [], period);
  assert.equal(progress.currentAmount, 3);
  assert.equal(progress.progressRate, 100);
});

test("quantity progress sums separate records and linked completed Todos in the selected period", () => {
  const target = { id: 9, userId: 101, type: "quantity", targetAmount: 10, startDate: "2026-11-01", endDate: "2026-11-30" };
  const period = { startDate: "2026-11-23", endDate: "2026-11-29" };
  const item = { goalId: 9, userId: 101, amount: 2, recordedAt: "2026-11-26T10:00:00" };
  const todos = [{ id: 1, goalId: 9, userId: 101, goalAmount: 3, isCompleted: true, completedAt: item.recordedAt }];
  const records = [
    item,
    { ...item, userId: 102 },
    { ...item, goalId: 8 },
    { ...item, recordedAt: "2026-11-22T10:00:00" },
  ];
  assert.equal(calculateGoalProgress(target, todos, [], period, records).currentAmount, 5);
  assert.equal(calculateGoalProgress({ ...target, type: "time" }, todos, [], period, records).currentAmount, 0);
});

test("calculates Timer hours using the local date and ignores unrelated or invalid records", () => {
  const start = new Date(2026, 10, 1, 0, 10).toISOString();
  const goalInHours = { ...goal, type: "time", targetAmount: 0.5 };
  const todos = [{ id: 1, userId: 101, goalId: goal.id, isCompleted: false }];
  const records = [
    { todoId: 1, startedAt: start, durationSeconds: 3600 },
    { todoId: 1, startedAt: "invalid", durationSeconds: 3600 },
    { todoId: 1, startedAt: start, durationSeconds: -60 },
    { todoId: 2, startedAt: start, durationSeconds: 3600 },
  ];
  assert.equal(calculateGoalProgress(goalInHours, todos, records).currentAmount, 1);
  assert.equal(calculateGoalProgress(goalInHours, todos, records).progressRate, 100);
  assert.equal(calculateGoalProgress(goalInHours, todos, []).currentAmount, 0);
});
