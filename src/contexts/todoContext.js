import { createContext, useContext } from "react";
import { initialCategories } from "../data/todoData";

export const TodoContext = createContext(null);

// 다른 화면에서 const { todos, addTodo } = useTodos(); 처럼 꺼내 쓴다.
export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos는 TodoProvider 안에서만 쓸 수 있어요.");
  }
  return context;
}

// 카테고리는 고정 목록이라 읽기 전용으로 바로 돌려준다.
export function useCategories() {
  return initialCategories;
}
