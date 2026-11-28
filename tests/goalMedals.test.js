import test from "node:test";
import assert from "node:assert/strict";
import { goalMedals } from "../src/pages/TodoPage/utils/goalMedals.js";

test("goal medals unlock at 1, 3 and 10 fully completed goals", () => {
  for (const count of [0, 1, 2, 3, 5, 9, 10]) {
    const goals = [
      { progressRate: 99.9 },
      ...Array.from({ length: count }, () => ({ progressRate: 100 })),
    ];
    const earned = goalMedals.filter((medal) => medal.isEarned({ goals, todos: [], getProgress: (goal) => goal }));
    const expected = [[301, 1], [302, 3], [303, 10], [304, 5]]
      .filter(([, threshold]) => count >= threshold).map(([id]) => id);
    assert.deepEqual(earned.map(({ id }) => id), expected);
  }
});

test("counts only distinct completed weeks and linked Todos belonging to the goal owner", () => {
  const weekly = { periodType: "week", userId: 101, startDate: "2025-11-02", endDate: "2025-11-08" };
  const goals = [{ ...weekly, id: 1 }, { ...weekly, id: 2 }, { id: 3, type: "time", userId: 101 }];
  const memberTodo = { goalId: 1, isCompleted: true, userId: 101 };
  const todos = [
    { ...memberTodo, id: 1 }, { ...memberTodo, id: 1 },
    { ...memberTodo, id: 2 }, { ...memberTodo, id: 3, userId: 102 },
    { ...memberTodo, id: 4, userId: 1 },
  ];
  const getProgress = ({ type }) => ({ progressRate: 100, currentAmount: type === "time" ? 5 : 0 });
  const earned = goalMedals.filter((medal) => medal.id >= 305 &&
    medal.isEarned({ goals, todos, getProgress, completedTogetherCount: 3 }));
  assert.deepEqual(earned.map(({ id }) => id), [305, 308, 311, 312, 314, 315]);
});
