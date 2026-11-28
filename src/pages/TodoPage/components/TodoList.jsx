import { useState } from "react";
import { Link } from "react-router-dom"; // 홈 다른 카드들과 같은 방식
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

// onTimerClick(todo): ▶를 눌렀을 때 할 일 (쓰는 페이지마다 다르게 넘긴다)
// 안 넘기면 ▶를 그리지 않는다
export default function TodoList({ onTimerClick }) {
  const { todos, toggleTodo, deleteTodo } = useTodos();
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

  // 1) 기간 안 + (켜져 있으면) 높음만 → 탭 개수는 여기서 센다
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

  // 묶을 날짜: 하루짜리 = 마감일, 기간 할 일 = 시작일 (이미 시작해서 진행 중이면 오늘, 다 지났으면 기간 첫날)
  // → 기간 할 일은 시작하는 날 줄에 한 번만 보인다 (D15)
  // 다음 주 이후에 시작하는 미완료 할 일 수 (D16). 오늘 탭이어도 "이번 주" 기준으로 센다
  // (안 하면 다음 주 이후 날짜로 추가한 할 일이 사라진 것처럼 보인다)
  const weekEnd = getPeriodRange("week").end; // "2026-11-28"
  const laterCount = todos.filter(
    (todo) => !todo.isCompleted && (todo.startDate ?? todo.dueDate) > weekEnd,
  ).length;

  const groupDateOf = (todo) => {
    if (!todo.startDate) return todo.dueDate;
    // 오늘 진행 중인 기간 할 일은 오늘 줄에 (지난 날짜 쪽으로 밀려 내려가지 않게), 다 지난 기간은 기간 첫날
    const first = todo.dueDate >= today ? today : start;
    return todo.startDate < first ? first : todo.startDate;
  };

  // 지난 날짜인가? → 오늘·앞으로 먼저, 지난 날짜는 아래로 (오늘 할 일이 밀리지 않게)
  const isPast = (todo) => groupDateOf(todo) < today;

  // 2) 상태 탭 → 3) 오늘·앞으로 먼저 → 날짜 → 미완료 먼저 → 시간 순 (시간 없는 할 일은 그날 맨 뒤)
  const visibleTodos = periodTodos
    .filter((todo) => {
      if (status === "incomplete") return !todo.isCompleted;
      if (status === "completed") return todo.isCompleted;
      return true; // all
    })
    .toSorted(
      (a, b) =>
        Number(isPast(a)) - Number(isPast(b)) || // 예: 오늘 1일 → 1, 3, 4, 5일 … 그다음 지난 20, 30일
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
        // ▶ 동작은 부모 페이지가 정한다. 누른 할 일을 그대로 넘겨 준다
        onStartTimer={onTimerClick ? () => onTimerClick(todo) : undefined}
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

      {/* 열 때마다 새로 그려서 입력칸이 깨끗하게 시작된다 */}
      {isFormOpen && (
        <TodoFormModal todo={editingTodo} onClose={() => setIsFormOpen(false)} />
      )}
    </section>
  );
}
