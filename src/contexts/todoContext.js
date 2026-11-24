import { createContext, useContext } from "react";

export const TodoContext = createContext(null);

// 다른 화면에서 const { todos, addTodo } = useTodos(); 처럼 꺼내 쓴다.
export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos는 TodoProvider 안에서만 쓸 수 있어요.");
  }
  return context;
}

// 카테고리 목록(기본 + 사용자가 추가한 것). 돌려주는 모양은 예전과 같은 배열이라 다른 기능 코드는 그대로 쓴다.
// 추가는 useTodos()의 addCategory(name)로 한다.
export function useCategories() {
  return useTodos().categories;
}
