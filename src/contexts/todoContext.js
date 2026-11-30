import { createContext, useContext } from "react";

export const TodoContext = createContext(null);

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos는 TodoProvider 안에서만 쓸 수 있어요.");
  }
  return context;
}

export function useCategories() {
  return useTodos().categories;
}
