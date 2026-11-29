import test from "node:test";
import assert from "node:assert/strict";
import { goalMedals, goalMedalSeries } from "../src/pages/TodoPage/utils/goalMedals.js";

test("goal medals unlock at 1, 3 and 10 fully completed goals", () => {
  for (const count of [0, 1, 2, 3, 5, 9, 10]) {
    const goals = [
      { progressRate: 99.9 },
      ...Array.from({ length: count }, () => ({ progressRate: 100 })),
    ];
    const earned = goalMedals.filter((medal) => medal.isEarned({ goals, todos: [], getProgress: (goal) => goal }));
    const expected = [[301, 1], [302, 3], [303, 10]]
      .filter(([, threshold]) => count >= threshold).map(([id]) => id);
    assert.deepEqual(earned.map(({ id }) => id), expected);
  }
});

test("the three goal medal series contain exactly the supported milestones", () => {
  assert.deepEqual(goalMedalSeries.map(({ ids }) => ids), [
    [301, 302, 303], [311, 312, 313], [314, 315, 316],
  ]);
  assert.deepEqual(goalMedals.map(({ id }) => id), goalMedalSeries.flatMap(({ ids }) => ids));
  const goals = [{ type: "quantity", currentAmount: 100 }, { type: "time", currentAmount: 5 }];
  const getProgress = (goal) => ({ ...goal, progressRate: 50 });
  const earned = goalMedals.filter((medal) => medal.isEarned({ goals, getProgress, completedTogetherCount: 3 }));
  assert.deepEqual(earned.map(({ id }) => id), [311, 312, 314, 315]);
});
