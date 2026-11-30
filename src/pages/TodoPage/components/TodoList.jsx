import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../../components/common/ui/Button";
import { useTodos, useCategories } from "../../../contexts/todoContext";
import cardStyles from "../../../components/common/ui/Card.module.css";
import segmentedStyles from "../../../components/common/ui/Segmented.module.css";
import {
  formatDate,
  formatMonthDay,
  formatPeriodLabel,
  getPeriodRange,
  isTodoInRange,
} from "../../../utils/date";
import TodoDetailModal from "./TodoDetailModal";
import TodoFilter from "./TodoFilter";
import TodoFormModal from "./TodoFormModal";
import TodoItem from "./TodoItem";
import styles from "./TodoList.module.css";

export default function TodoList({ onTimerClick }) {
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const categories = useCategories();
  const [period, setPeriod] = useState("today");
  const [status, setStatus] = useState("all");
  const [isImportantOnly, setIsImportantOnly] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [detailTodoId, setDetailTodoId] = useState(null);
  const today = formatDate();

  const detailTodo = todos.find((todo) => todo.id === detailTodoId);

  const { start, end } = getPeriodRange(period);
  // 기간 필터
  const periodTodos = todos.filter(
    (todo) =>
      isTodoInRange(todo, start, end) &&
      (!isImportantOnly || todo.priority === "high"),
  );
  const counts = {
    all: periodTodos.length,
    incomplete: periodTodos.filter((todo) => !todo.isCompleted).length,
    completed: periodTodos.filter((todo) => todo.isCompleted).length,
  };

  const weekEnd = getPeriodRange("week").end;
  // 다음 주 이후 할 일 개수
  const laterCount = todos.filter(
    (todo) => !todo.isCompleted && (todo.startDate || todo.dueDate) > weekEnd,
  ).length;

  // 여러 날 할 일은 한 번만 표시
  const groupDateOf = (todo) => {
    if (!todo.startDate) return todo.dueDate;
    const first = todo.dueDate >= today ? today : start;
    return todo.startDate < first ? first : todo.startDate;
  };

  const isPast = (todo) => groupDateOf(todo) < today;

  // 상태 필터 + 정렬
  const visibleTodos = periodTodos
    .filter((todo) => {
      if (status === "incomplete") return !todo.isCompleted;
      if (status === "completed") return todo.isCompleted;
      return true;
    })
    .sort(
      (a, b) =>
        Number(isPast(a)) - Number(isPast(b)) ||
        groupDateOf(a).localeCompare(groupDateOf(b)) ||
        Number(a.isCompleted) - Number(b.isCompleted) ||
        (a.scheduledTime || "99:99").localeCompare(b.scheduledTime || "99:99"),
    );

  // 날짜별로 묶기
  const groups = [];
  for (let i = 0; i < visibleTodos.length; i++) {
    const todo = visibleTodos[i];
    const last = groups[groups.length - 1];
    const date = groupDateOf(todo);
    if (last && last.date === date) last.items.push(todo);
    else groups.push({ date, items: [todo] });
  }

  const headingByPeriod = { today: "오늘의 할 일", week: "이번 주 할 일" };
  const periodOptions = [
    { value: "today", label: "오늘" },
    { value: "week", label: "이번 주" },
  ];
  const emptyByPeriod = { today: "오늘", week: "이번 주" };

  function renderItem(todo) {
    return (
      <TodoItem
        key={todo.id}
        todo={todo}
        categoryName={getCategoryName(todo.categoryId)}
        onToggle={toggleTodo}
        onOpen={() => setDetailTodoId(todo.id)}
        onStartTimer={onTimerClick ? () => onTimerClick(todo) : undefined}
      />
    );
  }

  function getCategoryName(categoryId) {
    const category = categories.find((item) => item.id === categoryId);
    return category ? category.name : undefined;
  }

  function openAddForm() {
    setEditingTodo(null);
    setIsFormOpen(true);
  }

  function openEditForm(todo) {
    setDetailTodoId(null);
    setEditingTodo(todo);
    setIsFormOpen(true);
  }

  // 할 일 삭제
  function handleDelete(todo) {
    if (!window.confirm(`"${todo.title}"을(를) 삭제할까요?`)) return;
    deleteTodo(todo.id);
    setDetailTodoId(null);
  }

  return (
    <section className={`${cardStyles.card} ${styles.section}`}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.heading}>{headingByPeriod[period]}</h2>
          <p className={styles.subheading}>{formatPeriodLabel(period)}</p>
        </div>
        <Button variant="text" onClick={openAddForm} aria-label="할 일 추가">
          <span className={styles.addLabel}>
            <svg className={styles.addIcon} viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            할 일 추가
          </span>
        </Button>
      </div>

      <div className={`${segmentedStyles.segmented} ${styles.periodTabs}`} role="group" aria-label="기간">
        {periodOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${segmentedStyles.segment} ${period === option.value ? segmentedStyles.active : ""}`}
            aria-pressed={period === option.value}
            onClick={() => setPeriod(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <TodoFilter
        status={status}
        onStatusChange={setStatus}
        counts={counts}
        isImportantOnly={isImportantOnly}
        onImportantOnlyChange={setIsImportantOnly}
      />

      {visibleTodos.length === 0 ? (
        <p className={styles.empty}>
          {status === "all" && !isImportantOnly
            ? `${emptyByPeriod[period]} 할 일이 없어요.`
            : "조건에 맞는 할 일이 없어요."}
        </p>
      ) : period === "today" ? (
        <ul className={styles.list}>{visibleTodos.map(renderItem)}</ul>
      ) : (
        <div className={styles.list}>
          {groups.map((group) => (
            <section key={group.date} className={styles.group}>
              <h3 className={`${styles.groupHeading} ${group.date === today ? styles.groupToday : ""} ${group.date < today ? styles.groupPast : ""}`}>
                {formatMonthDay(group.date)}
                {group.date === today && " · 오늘"}
              </h3>
              <ul className={styles.groupList}>{group.items.map(renderItem)}</ul>
            </section>
          ))}
        </div>
      )}

      {laterCount > 0 && (
        <p className={styles.later}>
          <span>다음 주 이후 할 일 {laterCount}개</span>
          <Link className={styles.laterLink} to="/calendar">
            캘린더에서 보기 →
          </Link>
        </p>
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

      {isFormOpen && (
        <TodoFormModal todo={editingTodo} onClose={() => setIsFormOpen(false)} />
      )}
    </section>
  );
}
