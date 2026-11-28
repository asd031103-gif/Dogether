import test from "node:test";
import assert from "node:assert/strict";
import { goalMedals } from "../src/pages/TodoPage/utils/goalMedals.js";

test("goal medals unlock at 1, 3 and 10 fully completed goals", () => {
  for (const count of [0, 1, 2, 3, 9, 10]) {
    const goals = [
      { progressRate: 99.9 },
      ...Array.from({ length: count }, () => ({ progressRate: 100 })),
    ];
    const earned = goalMedals.filter((medal) => medal.isEarned({ goals, getProgress: (goal) => goal }));
    assert.deepEqual(earned.map(({ id }) => id), [301, 302, 303].slice(0, [1, 3, 10].filter((n) => count >= n).length));
  }
});
