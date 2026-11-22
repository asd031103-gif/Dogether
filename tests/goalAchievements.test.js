import test from "node:test";
import assert from "node:assert/strict";
import { getGoalAchievements } from "../src/utils/goalAchievements.js";

test("awards goal, weekly, and team medals only at full completion", () => {
  const week = { id: 1, periodType: "week", progressRate: 100 };
  const year = { id: 2, periodType: "year", progressRate: 99.99 };
  const group = { id: 3, participants: [week, year] };
  const getProgress = (goal) => goal;

  const incomplete = getGoalAchievements([week, year], [group], getProgress);
  assert.deepEqual(incomplete.completedGoals, [week]);
  assert.deepEqual(incomplete.medals.map(({ earned }) => earned), [true, true, false]);

  const done = { ...year, progressRate: 100 };
  const completed = getGoalAchievements([week, done], [{ ...group, participants: [week, done] }], getProgress);
  assert.deepEqual(completed.medals.map(({ earned }) => earned), [true, true, true]);
});
