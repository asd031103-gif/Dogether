import { useState } from "react";
import Button from "../../../components/common/ui/Button";
import { useTodos, useCategories } from "../../../contexts/todoContext";
import cardStyles from "../../../components/common/ui/Card.module.css";
import { formatDate } from "../../../utils/date";
import TodoDetailModal from "./TodoDetailModal";
import TodoFilter from "./TodoFilter";
import TodoFormModal from "./TodoFormModal";
import TodoItem from "./TodoItem";
import styles from "./TodoList.module.css";

export default function TodoList() {
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const categories = useCategories();
  const [filter, setFilter] = useState("today"); // 카드 이름이 "오늘의 할 일"이라 처음엔 오늘 탭
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null); // null이면 추가, 할 일이 들어 있으면 수정
  const [detailTodoId, setDetailTodoId] = useState(null); // 상세 창에 보여줄 할 일의 id
  const today = formatDate();

  // id로 찾아야 수정한 뒤에도 최신 내용이 보인다
  const detailTodo = todos.find((todo) => todo.id === detailTodoId);

  // 탭: 전체(모든 날짜) · 중요(높음) · 오늘(dueDate가 오늘) · 완료
  const visibleTodos = todos
    .filter((todo) => {
      if (filter === "important") return todo.priority === "high"; // 중요 = high
      if (filter === "today") return todo.dueDate === today;
      if (filter === "completed") return todo.isCompleted;
      return true; // all
    })
    // 완료한 것은 맨 아래로 → 그 안에서 날짜 → 시간 순 (시간 없는 할 일은 그날 맨 뒤)
    .toSorted(
      (a, b) =>
        Number(a.isCompleted) - Number(b.isCompleted) ||
        a.dueDate.localeCompare(b.dueDate) ||
        (a.scheduledTime ?? "99:99").localeCompare(b.scheduledTime ?? "99:99"),
    );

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
    <section className={`${cardStyles.card} ${styles.section}`}>
      <div className={styles.header}>
        <h2 className={styles.heading}>오늘의 할 일</h2>
        {/* 공통 Button 모양은 그대로, 안쪽 내용(아이콘+글자) 배치만 홈에서 정한다 */}
        <Button variant="text" onClick={openAddForm} aria-label="할 일 추가">
          <span className={styles.addLabel}>
            <svg className={styles.addIcon} viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            할 일 추가
          </span>
        </Button>
      </div>

      <TodoFilter
        filter={filter}
        onFilterChange={setFilter}
      />

      {visibleTodos.length === 0 ? (
        <p className={styles.empty}>
          {filter === "today" ? "오늘 할 일이 없어요." : "조건에 맞는 할 일이 없어요."}
        </p>
      ) : (
        <ul className={styles.list}>
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              categoryName={getCategoryName(todo.categoryId)}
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
