import test from "node:test";
import assert from "node:assert/strict";
import { canDiscoverGoal, canJoinGoal, countCompletedTogetherGroups, getTogetherGroups } from "../src/utils/togetherProgress.js";

const source = { id: "source", userId: 101, visibility: "friends", endDate: "2026-11-30" };
const member = { id: "member", userId: 102, visibility: "private", togetherGroupId: source.id };
const accepted = [{ requesterId: 102, addresseeId: 101, status: "accepted" }];
const pending = [{ ...accepted[0], status: "pending" }];
const getProgress = ({ id }) => ({ goalId: id, progressRate: id === "source" ? 25 : 75 });

test("discovery respects public, friends, private, and membership scope", () => {
  assert.equal(canDiscoverGoal(source, 102, accepted), true);
  assert.equal(canDiscoverGoal(source, 102, pending), false);
  assert.equal(canDiscoverGoal(source, 103, accepted), false);
  assert.equal(canDiscoverGoal({ ...source, visibility: "public" }, 103, []), true);
  assert.equal(canDiscoverGoal({ ...source, visibility: "private" }, 102, accepted), false);
  assert.equal(canDiscoverGoal({ ...member, visibility: "public" }, 103, []), false);
  assert.equal(canDiscoverGoal(source, 101, accepted), false);
});

test("together achievement requires a finished group and each participant at 100% by its deadline", () => {
  const startDate = "2026-11-23";
  const goals = [{ ...source, startDate }, { ...member, startDate }];
  const group = { goal: source, participants: goals.map(({ id }) => ({ goalId: id })) };
  const completed = (_goal, range) => {
    assert.deepEqual(range, { startDate, endDate: "2026-11-30" });
    return { progressRate: 100 };
  };
  assert.equal(countCompletedTogetherGroups([group], goals, "2026-11-30", completed), 0);
  assert.equal(countCompletedTogetherGroups([group], goals, "2026-12-01", completed), 1);
  assert.equal(countCompletedTogetherGroups([group], goals, "2026-12-01",
    ({ id }) => ({ progressRate: id === member.id ? 99 : 100 })), 0);
  assert.equal(countCompletedTogetherGroups([{ ...group, participants: group.participants.slice(0, 1) }],
    goals, "2026-12-01", completed), 0);
});

test("prevents duplicate and expired joins and exposes progress only to participants", () => {
  assert.equal(canJoinGoal(source, 102, [source], accepted, "2026-11-30"), true);
  assert.equal(canJoinGoal(source, 102, [source, member], accepted, "2026-11-30"), false);
  assert.equal(canJoinGoal(source, 102, [source], accepted, "2026-12-01"), false);
  assert.deepEqual(getTogetherGroups([source, member], accepted, 103, getProgress), []);
  assert.deepEqual(getTogetherGroups([source, member], pending, 102, getProgress), []);
  assert.deepEqual(getTogetherGroups([member], accepted, 102, getProgress), []);
  assert.deepEqual(getTogetherGroups([source, member], accepted, 102, getProgress)[0].participants, [
    { goalId: "source", userId: 101, displayName: "유빈", progressRate: 25 },
    { goalId: "member", userId: 102, displayName: "태규", progressRate: 75 },
  ]);
});
