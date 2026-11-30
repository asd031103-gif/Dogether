import test from "node:test";
import assert from "node:assert/strict";
import { addExploreExamples } from "../src/data/goalMockData.js";
import { testUsers, exampleUsers } from "../src/data/socialMockData.js";

test("adds 30 public goals for ten searchable users without replacing saved goals", () => {
  assert.deepEqual(testUsers.map(({ id }) => id), [101, 102, 103]);
  assert.equal(exampleUsers.length, 10);
  const saved = { id: 54, userId: 101, title: "내 목표" };
  const seeded = addExploreExamples([saved], 55, "2026-11-29");
  assert.equal(seeded[0], saved);
  assert.equal(seeded.length, 31);
  assert.equal(new Set(seeded.map(({ id }) => id)).size, 31);
  assert.ok(exampleUsers.every(({ id }) => seeded.filter(({ userId }) => userId === id).length === 3));
  assert.ok(seeded.slice(1).every((goal) =>
    goal.visibility === "public" && goal.startDate === "2026-11-29" && goal.endDate === "2026-12-29"
  ));
  assert.deepEqual(addExploreExamples(seeded, 85, "2026-11-30"), seeded);
});
