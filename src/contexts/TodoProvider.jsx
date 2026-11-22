import { useEffect, useState } from "react";
import { TodoContext } from "./todoContext";
import { useSocial } from "./socialContext";
import { initialTodos } from "../data/todoData";
import { formatDateTime } from "../utils/date";

// 팀원들(goal, social)과 같은 "dogether-..." 이름 규칙
const TODOS_KEY = "dogether-todos";
const NEXT_ID_KEY = "dogether-todo-next-id";

// 브라우저에 저장된 Todo가 있으면 불러오고, 없으면 예시 데이터로 시작
function loadTodos() {
  try {
    const saved = localStorage.getItem(TODOS_KEY);
    return saved ? JSON.parse(saved) : initialTodos;
  } catch {
    return initialTodos;
  }
}

// 다음에 쓸 id. 삭제한 id를 다시 쓰지 않도록 따로 저장한다 (시간 기록이 엉뚱한 Todo에 붙는 것 방지).
function loadNextId(todos) {
  const saved = Number(localStorage.getItem(NEXT_ID_KEY)) || 0;
  const maxId = Math.max(0, ...todos.map((todo) => todo.id));
  return Math.max(saved, maxId + 1);
}

export default function TodoProvider({ children }) {
  const { currentUserId } = useSocial();
  const [todos, setTodos] = useState(loadTodos);
  const [nextId, setNextId] = useState(() => loadNextId(todos));

  // todos나 nextId가 바뀔 때마다 브라우저에 저장
  useEffect(() => {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    localStorage.setItem(NEXT_ID_KEY, String(nextId));
  }, [todos, nextId]);

  function addTodo(todoInput) {
    if (!todoInput.title?.trim()) return; // 제목 없으면 추가하지 않음

    const newTodo = {
      userId: currentUserId,
      priority: "medium",
      categoryId: null,
      goalId: null,
      allocatedTimeSeconds: 0,
      ...todoInput,
      id: nextId,
      isCompleted: false,
      createdAt: formatDateTime(),
      completedAt: null,
    };

    setTodos((prev) => [...prev, newTodo]);
    setNextId(nextId + 1);
  }

  function updateTodo(id, changes) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...changes, id } : todo))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // 완료 체크/해제. 완료 시각(completedAt)도 같이 바꾼다.
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isCompleted: !todo.isCompleted,
              completedAt: todo.isCompleted ? null : formatDateTime(),
            }
          : todo
      )
    );
  }

  return (
    <TodoContext.Provider
      value={{
        todos: todos.filter((todo) =>
          todo.userId === currentUserId || (currentUserId === 101 && todo.userId === 1)
        ),
        allTodos: todos,
        addTodo, updateTodo, deleteTodo, toggleTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}