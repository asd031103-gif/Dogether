import Button from "../../../components/common/ui/Button"; // 팀 공통 버튼
import { useCategories, useTodos } from "../../../contexts/todoContext";
import { getCategoryStyleKey } from "../../../data/todoData";
import { formatDate, formatMonthDay, isTodoInRange } from "../../../utils/date";
import TodoItem from "../../TodoPage/components/TodoItem"; // 홈과 같은 할 일 줄
import { useEvents } from "../contexts/eventContext";
import { ChevronIcon } from "./CalendarHeader";
import styles from "./DatePanel.module.css";

// 오른쪽 패널: 선택한 날짜의 일정·할 일 (명세: 우측 패널)
// date: "2026-11-25" / onPrev·onNext: 하루 이동 / onOpenEvent(id): 일정 수정 창 / onAddEvent: 일정 추가 창
// onOpenTodo(id): 할 일 상세 창 / onAddTodo: 할 일 추가 창
export default function DatePanel({ date, onPrev, onNext, onOpenEvent, onAddEvent, onOpenTodo, onAddTodo }) {
  const { events } = useEvents();
  const { todos, toggleTodo } = useTodos(); // 홈과 같은 저장소 → 체크하면 홈·달력 칸에도 반영
  const categories = useCategories();
  const prefix = date === formatDate() ? "오늘의 " : ""; // 명세: 오늘이면 "오늘의 일정"

  // 그날 일정: 시작 날짜가 같은 것 (일정은 하루짜리만 — 명세), 종일(00:00) 먼저 → 시각 순
  const dayEvents = events
    .filter((event) => event.startAt.slice(0, 10) === date)
    .toSorted((a, b) => a.startAt.localeCompare(b.startAt));

  // 그날 할 일: 홈 "오늘" 탭과 같은 함수 (기간 할 일도 걸치면 보임), 미완료 먼저
  const dayTodos = todos
    .filter((todo) => isTodoInRange(todo, date, date))
    .toSorted((a, b) => Number(a.isCompleted) - Number(b.isCompleted));

  function getCategoryName(categoryId) {
    return categories.find((category) => category.id === categoryId)?.name;
  }

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.date}>{formatMonthDay(date)}</h2>
        <div className={styles.nav}>
          <button type="button" className={styles.arrow} onClick={onPrev} aria-label="하루 전">
            <ChevronIcon direction="prev" />
          </button>
          <button type="button" className={styles.arrow} onClick={onNext} aria-label="하루 뒤">
            <ChevronIcon direction="next" />
          </button>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.heading}>{prefix}일정</h3>
          <Button variant="text" onClick={onAddEvent}>
            + 일정 추가
          </Button>
        </div>
        {dayEvents.length === 0 ? (
          <p className={styles.empty}>일정이 없어요.</p>
        ) : (
          <ul className={styles.list}>
            {dayEvents.map((event) => (
              <li key={event.id}>
                {/* 줄 전체가 버튼: 누르면 일정 수정 창. [제목] [카테고리 알약] ··· [시각] — 할 일 줄과 같은 순서 */}
                <button type="button" className={styles.eventRow} onClick={() => onOpenEvent(event.id)}>
                  <span className={styles.eventTitle}>{event.title}</span>
                  <span className={`${styles.category} ${styles[getCategoryStyleKey(event.categoryId)]}`}>
                    {getCategoryName(event.categoryId) ?? "기타"}
                  </span>
                  <span className={styles.eventTime}>
                    {event.isAllDay ? "종일" : `${event.startAt.slice(11, 16)} – ${event.endAt.slice(11, 16)}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.heading}>{prefix}할 일</h3>
          <Button variant="text" onClick={onAddTodo}>
            + 할 일 추가
          </Button>
        </div>
        {dayTodos.length === 0 ? (
          <p className={styles.empty}>할 일이 없어요.</p>
        ) : (
          <ul className={styles.list}>
            {dayTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                categoryName={getCategoryName(todo.categoryId)}
                onToggle={toggleTodo}
                onOpen={() => onOpenTodo(todo.id)} // 제목 클릭 → 홈과 같은 상세 창
              />
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
}
