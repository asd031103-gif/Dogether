import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

// showTimerButton: 타이머 화면 안에서 쓸 때는 false (이미 타이머라 ▶가 필요 없음)
export default function TodoList({ showTimerButton = true }) {
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const navigate = useNavigate();
  const categories = useCategories();
  // 기간: today | week (처음엔 오늘). 한 달처럼 긴 범위는 캘린더 담당이라 홈에는 두지 않는다
  const [period, setPeriod] = useState("today");
  const [status, setStatus] = useState("all"); // 상태: all | incomplete | completed
  const [isImportantOnly, setIsImportantOnly] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null); // null이면 추가, 할 일이 들어 있으면 수정
  const [detailTodoId, setDetailTodoId] = useState(null); // 상세 창에 보여줄 할 일의 id
  const today = formatDate();

  // id로 찾아야 수정한 뒤에도 최신 내용이 보인다
  const detailTodo = todos.find((todo) => todo.id === detailTodoId);

  // 1) 기간 안 + (켜져 있으면) 중요만 → 탭 개수는 여기서 센다
  const { start, end } = getPeriodRange(period);
  const periodTodos = todos.filter(
    (todo) =>
      isTodoInRange(todo, start, end) && // 기간 할 일은 하루라도 걸치면 보인다
      (!isImportantOnly || todo.priority === "high"), // 중요 = high
  );
  const counts = {
    all: periodTodos.length,
    incomplete: periodTodos.filter((todo) => !todo.isCompleted).length,
    completed: periodTodos.filter((todo) => todo.isCompleted).length,
  };

  // 묶을 날짜 = 마감일, 마감이 기간 뒤면 기간 마지막 날 (기간 할 일은 한 번만 보이게)
  const groupDateOf = (todo) => (todo.dueDate > end ? end : todo.dueDate);

  // 2) 상태 탭 → 3) 날짜 → 미완료 먼저 → 시간 순 (시간 없는 할 일은 그날 맨 뒤)
  const visibleTodos = periodTodos
    .filter((todo) => {
      if (status === "incomplete") return !todo.isCompleted;
      if (status === "completed") return todo.isCompleted;
      return true; // all
    })
    .toSorted(
      (a, b) =>
        groupDateOf(a).localeCompare(groupDateOf(b)) ||
        Number(a.isCompleted) - Number(b.isCompleted) ||
        (a.scheduledTime ?? "99:99").localeCompare(b.scheduledTime ?? "99:99"),
    );

  // 오늘이 아닐 때는 날짜별로 묶는다: [{ date: "2026-11-16", items: [...] }, ...]
  const groups = [];
  for (const todo of visibleTodos) {
    const last = groups.at(-1);
    const date = groupDateOf(todo);
    if (last?.date === date) last.items.push(todo);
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
        // 타이머 화면이 이 할 일을 골라 둔 채로 열리게 id를 같이 넘긴다
        onStartTimer={showTimerButton ? () => navigate("/timer", { state: { todoId: todo.id } }) : undefined}
      />
    );
  }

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
        <div>
          <h2 className={styles.heading}>{headingByPeriod[period]}</h2>
          <p className={styles.subheading}>{formatPeriodLabel(period)}</p>
        </div>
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

      {/* 기간: 공통 세그먼트 (오늘 · 이번 주 · 이번 달) */}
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
              <h3 className={`${styles.groupHeading} ${group.date === today ? styles.groupToday : ""}`}>
                {formatMonthDay(group.date)}
                {group.date === today && " · 오늘"}
              </h3>
              <ul className={styles.groupList}>{group.items.map(renderItem)}</ul>
            </section>
          ))}
        </div>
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
