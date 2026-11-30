import { createContext, useContext } from "react";

export const EventContext = createContext(null);

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEvents는 EventProvider 안에서만 쓸 수 있어요.");
  }
  return context;
}
