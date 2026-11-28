import { useEffect, useState, useSyncExternalStore } from "react";
import { GoalContext } from "./goalContext";
import { useTodos } from "./todoContext";
import { useSocial } from "./socialContext";
import { formatDate, formatDateTime } from "../utils/date";
import { canDiscoverGoal, canJoinGoal, countCompletedTogetherGroups, getTogetherGroups } from "../utils/togetherProgress";
import { addExploreExamples, mockGoals } from "../data/goalMockData";
import { calculateGoalProgress } from "../utils/goalProgress";
import { getTimerRecordSnapshot, subscribeToTimerRecords } from "../utils/timerRecords";

import { GOALS_KEY, nextGoalId } from "../utils/goalStorage";
import { clearChangedHomePins, getHomePinType, updateGoalForOwner } from "../utils/homeGoal";
import { GOAL_RECORDS_KEY, loadGoalRecords } from "../utils/goalRecords";

const EXPLORE_EXAMPLES_KEY = "dogether-explore-examples-v1";

function loadGoals() {
  try {
    const stored = JSON.parse(localStorage.getItem(GOALS_KEY));
    if (Array.isArray(stored)) {
      return stored.map((goal) => ({ ...goal, isShownOnHome: goal.isShownOnHome === true }));
    }
  } catch {
    // 손상된 저장값은 예시 목표로 복구한다.
  }
  return mockGoals;
}

export default function GoalProvider({ children }) {
  const { allTodos } = useTodos();
  const { currentUserId, friendships } = useSocial();
  const [goalRecords, setGoalRecords] = useState(() => loadGoalRecords(localStorage));
  const [goals, setGoals] = useState(() => {
    const storedGoals = loadGoals();
    return localStorage.getItem(EXPLORE_EXAMPLES_KEY) ? storedGoals
      : addExploreExamples(storedGoals, nextGoalId(storedGoals, allTodos, goalRecords));
  });
  const records = useSyncExternalStore(subscribeToTimerRecords, getTimerRecordSnapshot);
  const myGoals = goals.filter((goal) => goal.userId === currentUserId);

  useEffect(() => {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
    localStorage.setItem(EXPLORE_EXAMPLES_KEY, "1");
  }, [goals]);

  function addGoal(input) {
    setGoals((previous) => [...previous, {
      ...input, id: nextGoalId(previous, allTodos, goalRecords), userId: currentUserId,
      togetherGroupId: null, isShownOnHome: false, isHiddenOnHome: false,
    }]);
  }

  function updateGoal(id, input) {
    setGoals((previous) => updateGoalForOwner(previous, id, currentUserId, input));
  }

  function addGoalRecord(goalId, amount) {
    const goal = myGoals.find((item) => item.id === goalId);
    const recordedAt = formatDateTime();
    const date = recordedAt.slice(0, 10);
    if (goal?.type !== "quantity" || date < goal.startDate || date > goal.endDate ||
      !Number.isFinite(amount) || amount <= 0) return false;

    const record = { id: crypto.randomUUID(), goalId, userId: currentUserId, amount, recordedAt };
    const next = [...loadGoalRecords(localStorage), record];
    try {
      localStorage.setItem(GOAL_RECORDS_KEY, JSON.stringify(next));
      setGoalRecords(next);
      return true;
    } catch {
      return false;
    }
  }

  function deleteGoal(id) {
    setGoals((previous) => {
      if (!previous.some((goal) => goal.id === id && goal.userId === currentUserId)) return previous;
      return previous.filter((goal) => goal.id !== id).map((goal) =>
        goal.togetherGroupId === id
          ? { ...goal, togetherGroupId: null, isShownOnHome: false, isHiddenOnHome: false }
          : goal
      );
    });
  }

  const getProgress = (goal, period) => calculateGoalProgress(goal, allTodos, records, period, goalRecords);
  const getPinType = (goal) => getHomePinType(goal, goals);
  const discoverableGoals = goals.filter((goal) => canDiscoverGoal(goal, currentUserId, friendships));
  const togetherGroups = getTogetherGroups(goals, friendships, currentUserId, getProgress);
  const getCompletedTogetherCount = () => countCompletedTogetherGroups(togetherGroups, goals, formatDate(), getProgress);
  const canJoin = (goal) => canJoinGoal(goal, currentUserId, goals, friendships, formatDate());

  function joinGoal(sourceId) {
    const today = formatDate();
    setGoals((previous) => {
      const source = previous.find((goal) => goal.id === sourceId);
      if (!source || !canJoinGoal(source, currentUserId, previous, friendships, today)) return previous;
      const memberGoal = {
        ...source, id: nextGoalId(previous, allTodos, goalRecords), userId: currentUserId,
        visibility: "private", togetherGroupId: source.id, isShownOnHome: false, isHiddenOnHome: false,
      };
      return clearChangedHomePins(previous, [...previous, memberGoal]);
    });
  }

  function leaveGroup(groupId) {
    setGoals((previous) => clearChangedHomePins(previous, previous.map((goal) =>
      goal.togetherGroupId === groupId && goal.userId === currentUserId
        ? { ...goal, togetherGroupId: null, isShownOnHome: false, isHiddenOnHome: false }
        : goal
    )));
  }

  return (
    <GoalContext.Provider value={{
      myGoals, addGoal, updateGoal, deleteGoal, getProgress, addGoalRecord, getPinType,
      discoverableGoals, togetherGroups, getCompletedTogetherCount, canJoin, joinGoal, leaveGroup,
    }}>
      {children}
    </GoalContext.Provider>
  );
}
