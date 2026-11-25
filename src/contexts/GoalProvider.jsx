import { useEffect, useState, useSyncExternalStore } from "react";
import { GoalContext } from "./goalContext";
import { useTodos } from "./todoContext";
import { useSocial } from "./socialContext";
import { formatDate } from "../utils/date";
import { canDiscoverGoal, canJoinGoal, getTogetherGroups } from "../utils/togetherProgress";
import { mockGoals } from "../data/goalMockData";
import { calculateGoalProgress } from "../utils/goalProgress";
import { getTimerRecordSnapshot, subscribeToTimerRecords } from "../utils/timerRecords";

const GOALS_KEY = "dogether-goals";

function loadGoals() {
  try {
    const stored = JSON.parse(localStorage.getItem(GOALS_KEY));
    if (Array.isArray(stored)) return stored;
  } catch {
    // 손상된 저장값은 예시 목표로 복구한다.
  }
  return mockGoals;
}

export default function GoalProvider({ children }) {
  const { allTodos } = useTodos();
  const { currentUserId, friendships } = useSocial();
  const [goals, setGoals] = useState(loadGoals);
  const records = useSyncExternalStore(subscribeToTimerRecords, getTimerRecordSnapshot);
  const myGoals = goals.filter((goal) => goal.userId === currentUserId);

  useEffect(() => {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  }, [goals]);

  function addGoal(input) {
    const goal = { ...input, id: crypto.randomUUID(), userId: currentUserId, togetherGroupId: null };
    setGoals((previous) => [...previous, goal]);
  }

  function updateGoal(id, input) {
    setGoals((previous) => previous.map((goal) =>
      goal.id === id && goal.userId === currentUserId
        ? { ...goal, ...input, id: goal.id, userId: goal.userId, togetherGroupId: goal.togetherGroupId }
        : goal
    ));
  }

  function deleteGoal(id) {
    setGoals((previous) => {
      if (!previous.some((goal) => goal.id === id && goal.userId === currentUserId)) return previous;
      return previous.filter((goal) => goal.id !== id).map((goal) =>
        goal.togetherGroupId === id ? { ...goal, togetherGroupId: null } : goal
      );
    });
  }

  const getProgress = (goal, period) => calculateGoalProgress(goal, allTodos, records, period);
  const discoverableGoals = goals.filter((goal) => canDiscoverGoal(goal, currentUserId, friendships));
  const togetherGroups = getTogetherGroups(goals, friendships, currentUserId, getProgress);
  const canJoin = (goal) => canJoinGoal(goal, currentUserId, goals, friendships, formatDate());

  function joinGoal(sourceId) {
    const id = crypto.randomUUID();
    const today = formatDate();
    setGoals((previous) => {
      const source = previous.find((goal) => goal.id === sourceId);
      if (!source || !canJoinGoal(source, currentUserId, previous, friendships, today)) return previous;
      const memberGoal = { ...source, id, userId: currentUserId, visibility: "private", togetherGroupId: source.id };
      return [...previous, memberGoal];
    });
  }

  function leaveGroup(groupId) {
    setGoals((previous) => previous.map((goal) =>
      goal.togetherGroupId === groupId && goal.userId === currentUserId
        ? { ...goal, togetherGroupId: null }
        : goal
    ));
  }

  return (
    <GoalContext.Provider value={{
      myGoals, addGoal, updateGoal, deleteGoal, getProgress,
      discoverableGoals, togetherGroups, canJoin, joinGoal, leaveGroup,
    }}>
      {children}
    </GoalContext.Provider>
  );
}
