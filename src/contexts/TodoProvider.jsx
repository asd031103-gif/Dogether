import { useEffect, useMemo, useState } from "react";
import { TodoContext } from "./todoContext";
import { useSocial } from "./socialContext";
import { initialTodos, initialCategories } from "../data/todoData";
import { formatDateTime } from "../utils/date";
import { recordVisit } from "../utils/visitDays";
import { TODOS_KEY } from "../utils/goalStorage";

// 팀원들(goal, social)과 같은 "dogether-..." 이름 규칙
const NEXT_ID_KEY = "dogether-todo-next-id";
const CATEGORIES_KEY = "dogether-categories";

// 브라우저에 저장된 Todo가 있으면 불러오고, 없으면 예시 데이터로 시작
function loadTodos() {
  try {
    const saved = localStorage.getItem(TODOS_KEY);
    return withDemoUser(saved ? JSON.parse(saved) : initialTodos);
  } catch {
    return withDemoUser(initialTodos);
  }
}

// 사용자 구분 전 할 일(userId 1)은 테스트 사용자 A(101) 것 (goalProgress.js와 같은 규칙)
function withDemoUser(todos) {
  return todos.map((todo) => (todo.userId === 1 ? { ...todo, userId: 101 } : todo));
}

// 카테고리: 기본 5개 + 사용자가 추가한 것 (팀 합의 2026-11-21)
// 기본 5개는 항상 코드의 최신 이름을 쓰고, 저장된 것 중 사용자가 추가한 것만 뒤에 붙인다
// (기본 이름을 바꿔도 브라우저에 옛 이름이 남지 않게)
function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem(CATEGORIES_KEY));
    if (!Array.isArray(saved)) return initialCategories;
    const baseIds = new Set(initialCategories.map((category) => category.id));
    return [...initialCategories, ...saved.filter((category) => !baseIds.has(category.id))];
  } catch {
    return initialCategories;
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
  // 바뀔 때만 새 배열 (타이머 훅이 todos가 바뀌면 다시 계산해서)
  const myTodos = useMemo(() => todos.filter((todo) => todo.userId === currentUserId), [todos, currentUserId]);
  const [nextId, setNextId] = useState(() => loadNextId(todos));
  const [categories, setCategories] = useState(loadCategories);
  // 앱을 열 때 한 번 "오늘 접속"을 기록한다. Provider가 앱 전체를 감싸서 어느 페이지로 들어와도 기록된다.
  const [visitDates] = useState(() => recordVisit());

  // todos나 nextId가 바뀔 때마다 브라우저에 저장
  useEffect(() => {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    localStorage.setItem(NEXT_ID_KEY, String(nextId));
  }, [todos, nextId]);

  useEffect(() => {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  }, [categories]);

  // 새 카테고리를 추가하고 그 id를 돌려준다. 같은 이름이 이미 있으면 그 id를 돌려준다.
  // 이름 수정·삭제는 두지 않는다 (쓰던 할 일·통계가 꼬이지 않게)
  function addCategory(name) {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const same = categories.find((category) => category.name === trimmed);
    if (same) return same.id;

    const id = Math.max(0, ...categories.map((category) => category.id)) + 1;
    setCategories((prev) => [...prev, { id, name: trimmed }]);
    return id;
  }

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
      // todos = 지금 사용자 할 일만 (홈·캘린더·타이머가 같은 목록), allTodos = 전부 (함께하는 목표 진행률용)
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
