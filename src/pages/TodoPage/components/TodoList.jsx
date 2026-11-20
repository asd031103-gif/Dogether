import { useState } from "react";
import Button from "../../../components/common/ui/Button";
import { useTodos, useCategories } from "../../../contexts/todoContext";
import { formatDate } from "../../../utils/date";
import TodoDetailModal from "./TodoDetailModal";
import TodoFilter from "./TodoFilter";
import TodoFormModal from "./TodoFormModal";
import TodoItem from "./TodoItem";
import styles from "./TodoList.module.css";

export default function TodoList() {
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const categories = useCategories();
  const [filter, setFilter] = useState("all");
  const [isImportantOnly, setIsImportantOnly] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null); // null이면 추가, 할 일이 들어 있으면 수정
  const [detailTodoId, setDetailTodoId] = useState(null); // 상세 창에 보여줄 할 일의 id
  const today = formatDate();

  // id로 찾아야 수정한 뒤에도 최신 내용이 보인다
  const detailTodo = todos.find((todo) => todo.id === detailTodoId);

  // 오늘 날짜(dueDate)의 할 일만
  const todayTodos = todos.filter((todo) => todo.dueDate === today);

  // 필터 조건에 맞는 것만 남긴다
  const visibleTodos = todayTodos.filter((todo) => {
    if (filter === "incomplete" && todo.isCompleted) return false;
    if (filter === "completed" && !todo.isCompleted) return false;
    if (isImportantOnly && todo.priority !== "high") return false; // 중요 = high
    return true;
  });

  function getCategoryName(categoryId) {
    return categories.find((category) => category.id === categoryId)?.name;
  }

  function openAddForm() {
    setEditingTodo(null);
    setIsFormOpen(true);
  }

  function openEditForm(todo) {
    setDetailTodoId(null); // 상세 창을 닫고
    setEditingTodo(todo); // 이 할 일로
    setIsFormOpen(true); // 폼을 연다
  }

  function handleDelete(todo) {
    // 되돌릴 수 없으니 한 번 확인한다
    if (!window.confirm(`"${todo.title}"을(를) 삭제할까요?`)) return;
    deleteTodo(todo.id);
    setDetailTodoId(null);
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>오늘의 할 일</h2>
        <Button onClick={openAddForm}>할 일 추가</Button>
      </div>

      <TodoFilter
        filter={filter}
        onFilterChange={setFilter}
        isImportantOnly={isImportantOnly}
        onImportantOnlyChange={setIsImportantOnly}
      />

      {visibleTodos.length === 0 ? (
        <p className={styles.empty}>
          {todayTodos.length === 0
            ? "오늘 할 일이 없어요."
            : "조건에 맞는 할 일이 없어요."}
        </p>
      ) : (
        <ul className={styles.list}>
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onOpen={() => setDetailTodoId(todo.id)}
            />
          ))}
        </ul>
      )}

      {detailTodo && (
        <TodoDetailModal
          todo={detailTodo}
          categoryName={getCategoryName(detailTodo.categoryId)}
          onClose={() => setDetailTodoId(null)}
          onEdit={() => openEditForm(detailTodo)}
          onDelete={() => handleDelete(detailTodo)}
        />
      )}

      {/* 열 때마다 새로 그려서 입력칸이 깨끗하게 시작된다 */}
      {isFormOpen && (
        <TodoFormModal todo={editingTodo} onClose={() => setIsFormOpen(false)} />
      )}
    </section>
  );
}