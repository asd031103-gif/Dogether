import { useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import koLocale from "@fullcalendar/core/locales/ko";
import cardStyles from "../../components/common/ui/Card.module.css";
import CalendarHeader from "./components/CalendarHeader";
import CategoryLegend from "./components/CategoryLegend";
import DatePanel from "./components/DatePanel";
import EventFormModal from "./components/EventFormModal";
import AddKindTabs from "./components/AddKindTabs";
import WeekStatusColumn from "./components/WeekStatusColumn";
import TodoDetailModal from "../TodoPage/components/TodoDetailModal";
import TodoFormModal from "../TodoPage/components/TodoFormModal";
import EventDetailModal from "./components/EventDetailModal";
import EventProvider from "./contexts/EventProvider";
import { useEvents } from "./contexts/eventContext";
import { useCategories, useTodos } from "../../contexts/todoContext";
import { addDays, formatDate, nextDay } from "../../utils/date";
import { getCategoryStyleKey } from "../../data/todoData";
import styles from "./CalendarPage.module.css";

const viewNames = { day: "timeGridDay", week: "timeGridWeek", month: "dayGridMonth" };

// 일정 -> 달력 표시용
function toCalendarEvent(event) {
  const colorKey = getCategoryStyleKey(event.categoryId);

  return {
    id: String(event.id),
    title: event.title,
    start: event.startAt,
    end: event.endAt,
    allDay: event.isAllDay,
    classNames: [styles.chip, styles[colorKey]],
    extendedProps: { kind: "event" },
  };
}

// 할 일 -> 달력 표시용
function toCalendarTodo(todo) {
  const colorKey = getCategoryStyleKey(todo.categoryId);
  const isTimed = Boolean(todo.scheduledTime) && !todo.startDate;

  return {
    id: `todo-${todo.id}`,
    title: todo.title,
    start: isTimed ? `${todo.dueDate}T${todo.scheduledTime}:00` : todo.dueDate,
    end: isTimed ? undefined : nextDay(todo.dueDate),
    allDay: !isTimed,
    classNames: [styles.chip, styles[colorKey], styles.todoChip, todo.isCompleted ? styles.done : ""],
    extendedProps: { kind: "todo", todoId: todo.id, isCompleted: todo.isCompleted },
  };
}

export default function CalendarPage() {
  return (
    <EventProvider>
      <CalendarView />
    </EventProvider>
  );
}

function CalendarView() {
  const { events, deleteEvent } = useEvents();
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const categories = useCategories();
  const calendarRef = useRef(null);
  const [title, setTitle] = useState("");
  const [currentView, setCurrentView] = useState("month");
  const [selectedDate, setSelectedDate] = useState(formatDate());
  const [weekLayout, setWeekLayout] = useState(null);
  const gridRef = useRef(null);

  const [detailTodoId, setDetailTodoId] = useState(null);
  const [isTodoFormOpen, setIsTodoFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const detailTodo = todos.find((todo) => todo.id === detailTodoId);

  const [detailEventId, setDetailEventId] = useState(null);
  const detailEvent = events.find((event) => event.id === detailEventId);

  const [addKind, setAddKind] = useState(null);
  const kindTabs = <AddKindTabs value={addKind} onChange={setAddKind} />;

  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [formDate, setFormDate] = useState(formatDate());
  const selectedEvent = events.find((event) => event.id === selectedEventId);

  // 선택 날짜 이동
  function moveSelectedDate(days) {
    const date = addDays(selectedDate, days);
    setSelectedDate(date);
    api().gotoDate(date);
  }

  function openEditForm(eventId) {
    setSelectedEventId(eventId);
    setIsEventFormOpen(true);
  }

  function openEventEdit(event) {
    setDetailEventId(null);
    openEditForm(event.id);
  }

  // 일정 삭제
  function handleEventDelete(event) {
    if (!window.confirm(`"${event.title}"을(를) 삭제할까요?`)) return;
    deleteEvent(event.id);
    setDetailEventId(null);
  }

  function openTodoEdit(todo) {
    setDetailTodoId(null);
    setEditingTodo(todo);
    setIsTodoFormOpen(true);
  }

  function openTodoAdd() {
    setEditingTodo(null);
    setIsTodoFormOpen(true);
  }

  // 할 일 삭제
  function handleTodoDelete(todo) {
    if (!window.confirm(`"${todo.title}"을(를) 삭제할까요?`)) return;
    deleteTodo(todo.id);
    setDetailTodoId(null);
  }

  // 날짜 클릭 시 추가 창
  function openAddForm(dateText) {
    setSelectedEventId(null);
    setFormDate(dateText);
    setIsEventFormOpen(true);
  }

  // FullCalendar 조작 (이전/다음/오늘)
  // 참고: FullCalendar React - https://fullcalendar.io/docs/react
  const api = () => calendarRef.current.getApi();

  // 보기 변경 (일/주/월)
  function handleViewChange(view) {
    setCurrentView(view);
    api().changeView(viewNames[view]);
  }

  const isMonth = currentView === "month";

  function getCategoryName(categoryId) {
    const category = categories.find((item) => item.id === categoryId);
    return category ? category.name : undefined;
  }

  // 주간 열 높이 맞추기
  // 참고: MDN ResizeObserver, getBoundingClientRect - https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver
  function measureWeeks() {
    const grid = gridRef.current;
    const monthView = grid && grid.querySelector(".fc-dayGridMonth-view");
    if (!monthView) return;

    const gridTop = grid.getBoundingClientRect().top;
    const place = (element) => {
      const box = element.getBoundingClientRect();
      return { top: box.top - gridTop, height: box.height };
    };

    const rows = monthView.querySelectorAll(".fc-daygrid-body tr");
    setWeekLayout({
      header: place(monthView.querySelector(".fc-col-header")),
      weeks: [...rows].map((row) => ({
        weekStart: row.querySelector("[data-date]").dataset.date,
        ...place(row),
      })),
    });
  }

  const cardRef = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (calendarRef.current) calendarRef.current.getApi().updateSize();
      measureWeeks();
    });
    observer.observe(cardRef.current);
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.columns}>
        <section ref={cardRef} className={`${cardStyles.card} ${styles.calendar}`}>
          <CalendarHeader
            title={title}
            currentView={currentView}
            onViewChange={handleViewChange}
            onPrev={() => api().prev()}
            onNext={() => api().next()}
            onToday={() => {
              api().today();
              setSelectedDate(formatDate());
            }}
            onAdd={() => setAddKind("event")}
          />
          <div className={styles.gridRow}>
            <div ref={gridRef} className={isMonth ? styles.grid : `${styles.grid} ${styles.timeGrid}`}>
              <FullCalendar
                ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                locale={koLocale}
                firstDay={0}
                height={isMonth ? "auto" : "100%"}
                fixedWeekCount={false}
                headerToolbar={false}
                datesSet={(info) => {
                  setTitle(info.view.title);
                  requestAnimationFrame(measureWeeks);
                }}
                dayCellContent={(arg) => arg.dayNumberText.replace("일", "")}
                dayHeaderFormat={isMonth ? { weekday: "short" } : { weekday: "short", day: "numeric" }}
                allDayText="종일"
                slotDuration="01:00:00"
                slotLabelFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
                scrollTime="08:00:00"
                nowIndicator
                slotEventOverlap={false}
                events={[...events.map(toCalendarEvent), ...todos.map(toCalendarTodo)]}
                eventOrder="kind,isCompleted,start,title"
                dayMaxEventRows={3}
                eventDisplay="block"
                eventTimeFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
                eventContent={(arg) => (
                  <span className={styles.chipText}>
                    {arg.event.extendedProps.kind === "todo" && (
                      <button
                        type="button"
                        className={styles.todoCheck}
                        data-todo-check
                        aria-label={`${arg.event.title} ${arg.event.extendedProps.isCompleted ? "완료 취소" : "완료"}`}
                      >
                        {arg.event.extendedProps.isCompleted && "✓"}
                      </button>
                    )}
                    <span className={styles.chipTitle}>{arg.event.title}</span>
                  </span>
                )}
                dateClick={(info) => setSelectedDate(info.dateStr.slice(0, 10))}
                moreLinkClick={(info) => {
                  setSelectedDate(formatDate(info.date));
                }}
                dayCellClassNames={(arg) => (formatDate(arg.date) === selectedDate ? styles.selectedDay : "")}
                eventClick={(info) => {
                  const { kind, todoId } = info.event.extendedProps;
                  if (kind === "todo") {
                    // ○ 누르면 완료, 제목 누르면 상세
                    // 참고: MDN closest - https://developer.mozilla.org/ko/docs/Web/API/Element/closest
                    if (info.jsEvent.target.closest("[data-todo-check]")) toggleTodo(todoId);
                    else setDetailTodoId(todoId);
                    return;
                  }
                  setDetailEventId(Number(info.event.id));
                }}
              />
            </div>
            {isMonth && weekLayout && <WeekStatusColumn header={weekLayout.header} weeks={weekLayout.weeks} />}
          </div>
          <CategoryLegend />
        </section>
        <DatePanel
          key={selectedDate}
          date={selectedDate}
          onPrev={() => moveSelectedDate(-1)}
          onNext={() => moveSelectedDate(1)}
          onOpenEvent={setDetailEventId}
          onAddEvent={() => openAddForm(selectedDate)}
          onOpenTodo={setDetailTodoId}
          onAddTodo={openTodoAdd}
        />
      </div>

      {isEventFormOpen && (
        <EventFormModal
          event={selectedEvent}
          date={formDate}
          onClose={() => setIsEventFormOpen(false)}
        />
      )}

      {addKind === "event" && (
        <EventFormModal date={selectedDate} kindTabs={kindTabs} onClose={() => setAddKind(null)} />
      )}
      {addKind === "todo" && (
        <TodoFormModal date={selectedDate} kindTabs={kindTabs} onClose={() => setAddKind(null)} />
      )}

      {detailEvent && (
        <EventDetailModal
          event={detailEvent}
          categoryName={getCategoryName(detailEvent.categoryId)}
          onClose={() => setDetailEventId(null)}
          onEdit={() => openEventEdit(detailEvent)}
          onDelete={() => handleEventDelete(detailEvent)}
        />
      )}

      {detailTodo && (
        <TodoDetailModal
          todo={detailTodo}
          categoryName={getCategoryName(detailTodo.categoryId)}
          onClose={() => setDetailTodoId(null)}
          onEdit={() => openTodoEdit(detailTodo)}
          onDelete={() => handleTodoDelete(detailTodo)}
        />
      )}

      {isTodoFormOpen && (
        <TodoFormModal todo={editingTodo} date={selectedDate} onClose={() => setIsTodoFormOpen(false)} />
      )}
    </div>
  );
}
