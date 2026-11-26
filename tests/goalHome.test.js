import test from "node:test";
import assert from "node:assert/strict";
import { GOALS_KEY, TODOS_KEY, migrateStoredGoalIds, nextGoalId } from "../src/utils/goalStorage.js";
import { canShowOnHome, compareHomeGoals, updateGoalForOwner } from "../src/utils/homeGoal.js";

test("goal ID migration keeps Todo and group links and can resume after a failed write", () => {
  const data = new Map([
    [GOALS_KEY, JSON.stringify([{ id: "owner" }, { id: "member", togetherGroupId: "owner" }, { id: 3 }])],
    [TODOS_KEY, JSON.stringify([{ id: 9, goalId: "member" }, { id: 10, goalId: 10 }])],
  ]);
  let fail = true;
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem(key, value) {
      if (fail && key === GOALS_KEY) throw new Error("failed write");
      data.set(key, value);
    },
    removeItem: (key) => data.delete(key),
  };
  assert.throws(() => migrateStoredGoalIds(storage), /failed write/);
  fail = false;
  migrateStoredGoalIds(storage);
  migrateStoredGoalIds(storage);
  const goals = JSON.parse(data.get(GOALS_KEY));
  const todos = JSON.parse(data.get(TODOS_KEY));
  assert.equal(goals[0].id, 11);
  assert.equal(goals[1].togetherGroupId, 11);
  assert.equal(todos[0].goalId, goals[1].id);
  assert.equal(nextGoalId(goals, todos), 13);
});

test("pinning replaces the same user's pin of the same kind only", () => {
  const base = { userId: 101, periodType: "week", endDate: "2026-12-02" };
  const goals = [
    { ...base, id: 1, isShownOnHome: true },
    { ...base, id: 2, endDate: "2026-12-08" },
    { ...base, id: 3, togetherGroupId: 11, isShownOnHome: true },
    { ...base, id: 4, userId: 102, isShownOnHome: true },
    { ...base, id: 5, togetherGroupId: 12 },
  ];
  let updated = updateGoalForOwner(goals, 2, 101, { isShownOnHome: true });
  assert.deepEqual(updated.slice(0, 4).map(({ isShownOnHome }) => isShownOnHome), [false, true, true, true]);
  assert.equal(canShowOnHome(updated[0]), false);
  assert.equal(updated.slice(0, 2).toSorted(compareHomeGoals)[0].id, 2);
  updated = updateGoalForOwner(updated, 5, 101, { isShownOnHome: true });
  assert.equal(updated[2].isShownOnHome, false);
  assert.equal(canShowOnHome(updated[2]), false);
  assert.equal(updated[4].isShownOnHome, true);
  assert.equal(updateGoalForOwner(updated, 4, 101, { isShownOnHome: false }), updated);
});

test("unpinning a replacement does not make the displaced goal reappear", () => {
  const first = { id: 1, userId: 101, periodType: "week", isShownOnHome: true };
  const second = { ...first, id: 2, isShownOnHome: false };
  const replaced = updateGoalForOwner([first, second], 2, 101, { isShownOnHome: true });
  const unpinned = updateGoalForOwner(replaced, 2, 101, { isShownOnHome: false });
  assert.deepEqual(unpinned.filter(canShowOnHome), []);
});

test("explicitly unpinned goals stay out of home fallback until pinned again", () => {
  const first = { id: 1, userId: 101, periodType: "week", endDate: "2026-12-02", isShownOnHome: true };
  const second = { ...first, id: 2, endDate: "2026-12-08", isShownOnHome: false };
  const together = { ...first, id: 3, togetherGroupId: 10 };
  let goals = updateGoalForOwner([first, second, together], 1, 101, { isShownOnHome: false });
  assert.deepEqual(goals.filter(canShowOnHome).map(({ id }) => id), [2, 3]);
  goals = updateGoalForOwner(goals, 3, 101, { isShownOnHome: false });
  assert.deepEqual(goals.filter(canShowOnHome).map(({ id }) => id), [2]);
  goals = updateGoalForOwner(goals, 1, 101, { isShownOnHome: true });
  assert.deepEqual(goals.filter(canShowOnHome).toSorted(compareHomeGoals).map(({ id }) => id), [1, 2]);
});
