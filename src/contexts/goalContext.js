import { createContext, useContext } from "react";

export const GoalContext = createContext(null);

export function useGoals() {
  const context = useContext(GoalContext);
  if (!context) throw new Error("useGoals는 GoalProvider 안에서만 쓸 수 있어요.");
  return context;
}
