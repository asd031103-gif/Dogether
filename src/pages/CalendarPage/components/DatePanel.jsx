import { useState } from "react";
import Button from "../../../components/common/ui/Button";
import { useCategories, useTodos } from "../../../contexts/todoContext";
import { getCategoryStyleKey } from "../../../data/todoData";
import { formatDate, formatMonthDay, isTodoInRange } from "../../../utils/date";
import TodoItem from "../../TodoPage/components/TodoItem";
import { useEvents } from "../contexts/eventContext";
import { ChevronIcon } from "./CalendarHeader";
import GoalPanel from "./GoalPanel";
import InfoIcon from "../../TodoPage/components/InfoIcon";
import styles from "./DatePanel.module.css";

const VISIBLE_COUNT = 3;

function MoreButton({ total, isOpen, onToggle }) {
  if (total <= VISIBLE_COUNT) return null;
  return (
    <button type="button" className={styles.more} onClick={onToggle}>
      {isOpen ? "접기" : `+ ${total - VISIBLE_COUNT}개 더 보기`}
    </button>
  );
}

export default function DatePanel({ date, onPrev, onNext, onOpenEvent, onAddEvent, onOpenTodo, onAddTodo }) {
  const { events } = useEvents();
  const { todos, toggleTodo } = useTodos();
  const categories = useCategories();
  const prefix = date === formatDate() ? "오늘의 " : "";

  const dayEvents = events
    .filter((event) => event.startAt.slice(0, 10) === date)
    .sort((a, b) => a.startAt.localeCompare(b.startAt));

  const dayTodos = todos
    .filter((todo) => isTodoInRange(todo, date, date))
    .sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted));

  const [isEventsOpen, setIsEventsOpen] = useState(false);
  const [isTodosOpen, setIsTodosOpen] = useState(false);
  const shownEvents = isEventsOpen ? dayEvents : dayEvents.slice(0, VISIBLE_COUNT);
  const shownTodos = isTodosOpen ? dayTodos : dayTodos.slice(0, VISIBLE_COUNT);

  function getCategoryName(categoryId) {
    const category = categories.find((item) => item.id === categoryId);
    return category ? category.name : undefined;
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
            {shownEvents.map((event) => (
              <li key={event.id}>
                <button type="button" className={styles.eventRow} onClick={() => onOpenEvent(event.id)}>
                  <span className={`${styles.dot} ${styles[getCategoryStyleKey(event.categoryId)]}`} aria-hidden="true" />
                  <span className={styles.eventTitle}>{event.title}</span>
                  <span className={`${styles.category} ${styles[getCategoryStyleKey(event.categoryId)]}`}>
                    {getCategoryName(event.categoryId) || "기타"}
                  </span>
                  {event.memo && (
                    <span className={styles.memoIcon} title={event.memo} role="img" aria-label="메모 있음">
                      <InfoIcon name="memo" className={styles.memoSvg} />
                    </span>
                  )}
                  <span className={styles.eventTime}>
                    {event.isAllDay ? "종일" : `${event.startAt.slice(11, 16)} – ${event.endAt.slice(11, 16)}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <MoreButton total={dayEvents.length} isOpen={isEventsOpen} onToggle={() => setIsEventsOpen(!isEventsOpen)} />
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
            {shownTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                categoryName={getCategoryName(todo.categoryId)}
                onToggle={toggleTodo}
                isCompact
                onOpen={() => onOpenTodo(todo.id)}
              />
            ))}
          </ul>
        )}
        <MoreButton total={dayTodos.length} isOpen={isTodosOpen} onToggle={() => setIsTodosOpen(!isTodosOpen)} />
      </section>

      <GoalPanel />
    </aside>
  );
}
