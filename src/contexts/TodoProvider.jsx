import { useEffect, useMemo, useState } from "react";
import { TodoContext } from "./todoContext";
import { useSocial } from "./socialContext";
import { initialTodos, initialCategories } from "../data/todoData";
import { formatDateTime } from "../utils/date";
import { recordVisit } from "../utils/visitDays";
import { TODOS_KEY } from "../utils/goalStorage";

const NEXT_ID_KEY = "dogether-todo-next-id";
const CATEGORIES_KEY = "dogether-categories";

// 저장된 할 일 불러오기
function loadTodos() {
  try {
    const saved = localStorage.getItem(TODOS_KEY);
    return withDemoUser(saved ? JSON.parse(saved) : initialTodos);
  } catch {
    return withDemoUser(initialTodos);
  }
}

function withDemoUser(todos) {
  return todos.map((todo) => (todo.userId === 1 ? { ...todo, userId: 101 } : todo));
}

// 카테고리 불러오기
function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem(CATEGORIES_KEY));
    if (!Array.isArray(saved)) return initialCategories;
    const baseIds = initialCategories.map((category) => category.id);
    return [...initialCategories, ...saved.filter((category) => !baseIds.includes(category.id))];
  } catch {
    return initialCategories;
  }
}

// 다음 할 일 id
function loadNextId(todos) {
  const saved = Number(localStorage.getItem(NEXT_ID_KEY)) || 0;
  const maxId = Math.max(0, ...todos.map((todo) => todo.id));
  return Math.max(saved, maxId + 1);
}

export default function TodoProvider({ children }) {
  const { currentUserId } = useSocial();
  const [todos, setTodos] = useState(loadTodos());
  // 현재 사용자 할 일
  const myTodos = useMemo(() => todos.filter((todo) => todo.userId === currentUserId), [todos, currentUserId]);
  const [nextId, setNextId] = useState(loadNextId(todos));
  const [categories, setCategories] = useState(loadCategories());
  const [visitDates] = useState(recordVisit());

  useEffect(() => {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    localStorage.setItem(NEXT_ID_KEY, String(nextId));
  }, [todos, nextId]);

  useEffect(() => {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  }, [categories]);

  // 카테고리 추가
  function addCategory(name) {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const same = categories.find((category) => category.name === trimmed);
    if (same) return same.id;

    const id = Math.max(0, ...categories.map((category) => category.id)) + 1;
    setCategories((prev) => [...prev, { id, name: trimmed }]);
    return id;
  }

  // 할 일 추가
  function addTodo(todoInput) {
    if (!todoInput.title || !todoInput.title.trim()) return;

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

  // 할 일 수정
  function updateTodo(id, changes) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...changes, id } : todo))
    );
  }

  // 할 일 삭제
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // 완료 체크
  // 참고: React useState 이전 값으로 업데이트 - https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state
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
      value={{ todos: myTodos,
             allTodos : todos,
             addTodo,
             updateTodo,
             deleteTodo,
             toggleTodo,
             categories,
             addCategory,
             visitDates }}
    >
      {children}
    </TodoContext.Provider>
  );
}
