import { useEffect, useState, useSyncExternalStore } from "react";
import { GoalContext } from "./goalContext";
import { useTodos } from "./todoContext";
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
  const { todos } = useTodos();
  const [goals, setGoals] = useState(loadGoals);
  const records = useSyncExternalStore(subscribeToTimerRecords, getTimerRecordSnapshot);
  const currentUserId = 101;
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
    setGoals((previous) => previous.filter((goal) =>
      goal.id !== id || goal.userId !== currentUserId
    ));
  }

  const getProgress = (goal, period) => calculateGoalProgress(goal, todos, records, period);

  return (
    <GoalContext.Provider value={{ myGoals, addGoal, updateGoal, deleteGoal, getProgress }}>
      {children}
    </GoalContext.Provider>
  );
}
