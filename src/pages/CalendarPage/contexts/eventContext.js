import { createContext, useContext } from "react";

export const EventContext = createContext(null);

// 캘린더 안에서 const { events, addEvent } = useEvents(); 처럼 꺼내 쓴다.
export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEvents는 EventProvider 안에서만 쓸 수 있어요.");
  }
  return context;
}
