import { mockUsers } from "../data/socialMockData.js";

export function canDiscoverGoal(goal, viewerId, friendships) {
  if (goal.userId === viewerId || goal.togetherGroupId != null) return false;
  if (goal.visibility === "public") return true;
  return goal.visibility === "friends" && friendships.some(({ requesterId, addresseeId, status }) =>
    status === "accepted" &&
    ((requesterId === goal.userId && addresseeId === viewerId) ||
      (addresseeId === goal.userId && requesterId === viewerId))
  );
}

export function canJoinGoal(source, viewerId, goals, friendships, today) {
  return canDiscoverGoal(source, viewerId, friendships) &&
    source.endDate >= today &&
    !goals.some((goal) => goal.togetherGroupId === source.id && goal.userId === viewerId);
}

export function getTogetherGroups(goals, friendships, viewerId, getProgress) {
  return goals.filter((goal) => goal.togetherGroupId == null).flatMap((source) => {
    const members = goals.filter((goal) =>
      goal.togetherGroupId === source.id && canDiscoverGoal(source, goal.userId, friendships)
    );
    if (!members.length) return [];
    const participants = [source, ...members];
    if (!participants.some((goal) => goal.userId === viewerId)) return [];

    return [{
      id: source.id,
      goal: source,
      participants: participants.map((goal) => ({
        ...getProgress(goal),
        userId: goal.userId,
        displayName: mockUsers.find((user) => user.id === goal.userId)?.displayName ?? "사용자",
      })),
    }];
  });
}
