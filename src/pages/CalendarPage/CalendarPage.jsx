import { useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid"; // 일·주 시간 격자
import interactionPlugin from "@fullcalendar/interaction"; // 날짜·칩 클릭용
import koLocale from "@fullcalendar/core/locales/ko";
import cardStyles from "../../components/common/ui/Card.module.css";
import CalendarHeader from "./components/CalendarHeader";
import CategoryLegend from "./components/CategoryLegend";
import DatePanel from "./components/DatePanel";
import EventFormModal from "./components/EventFormModal";
import AddKindTabs from "./components/AddKindTabs";
import WeekStatusColumn from "./components/WeekStatusColumn";
import TodoDetailModal from "../TodoPage/components/TodoDetailModal"; // 홈과 같은 할 일 창
import TodoFormModal from "../TodoPage/components/TodoFormModal";
import EventDetailModal from "./components/EventDetailModal";
import EventProvider from "./contexts/EventProvider";
import { useEvents } from "./contexts/eventContext";
import { useCategories, useTodos } from "../../contexts/todoContext";
import { addDays, formatDate, nextDay } from "../../utils/date";
import { getCategoryStyleKey } from "../../data/todoData";
import styles from "./CalendarPage.module.css";

// 우리 보기 이름(노션 명세 currentView) → FullCalendar 보기 이름
const viewNames = { day: "timeGridDay", week: "timeGridWeek", month: "dayGridMonth" };

// 우리 일정 → FullCalendar가 읽는 모양
function toCalendarEvent(event) {
  const colorKey = getCategoryStyleKey(event.categoryId); // 없으면 "기타" 색, 사용자 추가는 회색

  // 종일은 "그날 00:00 ~ 다음 날 00:00"으로 저장해서 FullCalendar 방식과 같다 → 그대로 넘긴다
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

// 우리 할 일 → FullCalendar 칩 (구글 캘린더처럼 칸에 ○ 할 일도 보여 준다, D19)
function toCalendarTodo(todo) {
  const colorKey = getCategoryStyleKey(todo.categoryId);
  const isTimed = Boolean(todo.scheduledTime) && !todo.startDate; // 하루짜리 + 시작 시각 있음 → 일·주에선 그 시각 칸에

  return {
    id: `todo-${todo.id}`, // 일정 id(1, 2, 3)와 안 겹치게
    title: todo.title,
    start: isTimed ? `${todo.dueDate}T${todo.scheduledTime}:00` : todo.dueDate, // 2026-11-26 기간 할 일도 마감일 칸에만 (긴 막대가 다른 칸을 가려서)
    end: isTimed ? undefined : nextDay(todo.dueDate), // 종일은 마감 다음 날 0시까지 (FullCalendar 방식)
    allDay: !isTimed,
    classNames: [styles.chip, styles[colorKey], styles.todoChip, todo.isCompleted ? styles.done : ""],
    extendedProps: { kind: "todo", todoId: todo.id, isCompleted: todo.isCompleted },
  };
}

// 일정 저장소로 감싸기. 안쪽(CalendarView)에서 useEvents()로 일정을 꺼낼 수 있게 한다
export default function CalendarPage() {
  return (
    <EventProvider>
      <CalendarView />
    </EventProvider>
  );
}

function CalendarView() {
  const { events, deleteEvent } = useEvents(); // 저장소에서 일정 목록 꺼내기 (삭제는 상세 창에서)
  const { todos, toggleTodo, deleteTodo } = useTodos(); // 홈과 같은 할 일 저장소 (체크하면 홈에도 바로 반영)
  const categories = useCategories();
  const calendarRef = useRef(null); // 달력을 직접 조종할 손잡이 (이전·다음·오늘)
  const [title, setTitle] = useState(""); // 머리에 보일 "2026년 11월"
  const [currentView, setCurrentView] = useState("month"); // 일·주·월 보기, 기본은 월 (명세)
  const [selectedDate, setSelectedDate] = useState(formatDate()); // 패널에 보일 날짜, 처음엔 오늘 (명세)
  const [weekLayout, setWeekLayout] = useState(null); // 주간 열 자리: { header, weeks } — 달력을 재서 채움
  const gridRef = useRef(null); // 달력을 감싼 상자 (줄 위치를 잴 때 기준)

  // 할 일 창 (홈 TodoList와 같은 이름·같은 흐름: 상세 → 수정·삭제, 추가)
  const [detailTodoId, setDetailTodoId] = useState(null); // 상세 창에 보일 할 일 id
  const [isTodoFormOpen, setIsTodoFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null); // null이면 추가, 할 일이 들어 있으면 수정
  const detailTodo = todos.find((todo) => todo.id === detailTodoId); // id로 찾아야 수정 뒤에도 최신

  // 일정 상세 창 (할 일 상세와 같은 방식: 누르면 상세 → [수정]·[삭제])
  const [detailEventId, setDetailEventId] = useState(null); // 상세 창에 보일 일정 id
  const detailEvent = events.find((event) => event.id === detailEventId);

  // 머리 ⊕ 추가로 연 창: "event" | "todo" | null(안 열림). 탭을 누르면 이 값만 바뀌어 창이 바뀐다
  // shortcut: 탭을 바꾸면 창을 새로 그려서 쓰던 제목이 안 넘어간다, 이어 주려면 제목 상태를 여기로 올리기
  const [addKind, setAddKind] = useState(null);
  const kindTabs = <AddKindTabs value={addKind} onChange={setAddKind} />;

  // 일정 폼 (노션 명세 calendarUiState 이름 그대로)
  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null); // null이면 추가 모드
  const [formDate, setFormDate] = useState(formatDate()); // 추가할 때 처음 채울 날짜
  const selectedEvent = events.find((event) => event.id === selectedEventId);

  // 패널 ‹ ›: 선택 날짜를 하루 옮기고, 달력도 그 날짜로 따라가게 (11/30 → 12/1이면 12월로)
  function moveSelectedDate(days) {
    const date = addDays(selectedDate, days);
    setSelectedDate(date);
    api().gotoDate(date);
  }

  // 일정 수정 창 열기 (상세 창의 [수정]이 부른다)
  function openEditForm(eventId) {
    setSelectedEventId(eventId);
    setIsEventFormOpen(true);
  }

  // 일정 상세 → 수정·삭제 (할 일 openTodoEdit·handleTodoDelete와 같은 흐름)
  function openEventEdit(event) {
    setDetailEventId(null); // 상세 창을 닫고
    openEditForm(event.id); // 수정 창을 연다
  }

  function handleEventDelete(event) {
    if (!window.confirm(`"${event.title}"을(를) 삭제할까요?`)) return; // 되돌릴 수 없으니 확인
    deleteEvent(event.id);
    setDetailEventId(null);
  }

  function openTodoEdit(todo) {
    setDetailTodoId(null); // 상세 창을 닫고
    setEditingTodo(todo); // 이 할 일로
    setIsTodoFormOpen(true); // 수정 창을 연다
  }

  function openTodoAdd() {
    setEditingTodo(null); // 추가 모드 (날짜는 아래에서 selectedDate로)
    setIsTodoFormOpen(true);
  }

  function handleTodoDelete(todo) {
    if (!window.confirm(`"${todo.title}"을(를) 삭제할까요?`)) return; // 되돌릴 수 없으니 확인
    deleteTodo(todo.id);
    setDetailTodoId(null);
  }

  // 일정 추가 창 열기 (날짜 칸 클릭·[+ 일정 추가] 버튼이 같이 쓴다)
  function openAddForm(dateText) {
    setSelectedEventId(null); // 추가 모드
    setFormDate(dateText); // 창에 처음 채울 날짜 "2026-11-26"
    setIsEventFormOpen(true);
  }

  // 손잡이로 FullCalendar 조종 도구(api)를 꺼낸다
  const api = () => calendarRef.current.getApi();

  // 탭을 누르면: 탭 표시 바꾸고 → FullCalendar 보기도 바꾼다
  function handleViewChange(view) {
    setCurrentView(view);
    api().changeView(viewNames[view]);
  }

  const isMonth = currentView === "month";

  // 달력 줄 재기: 요일 머리와 주 줄마다 "상자 위에서 몇 px 아래, 높이 몇 px"인지 → 주간 열이 같은 자리에 칸을 놓는다
  function measureWeeks() {
    const grid = gridRef.current;
    const monthView = grid?.querySelector(".fc-dayGridMonth-view"); // 월 보기일 때만 있음
    if (!monthView) return; // 일·주 보기면 재지 않음 (열도 안 보임)

    const gridTop = grid.getBoundingClientRect().top;
    // 화면 위치 → 상자 기준 위치로 바꾸기
    const place = (element) => {
      const box = element.getBoundingClientRect();
      return { top: box.top - gridTop, height: box.height };
    };

    const rows = monthView.querySelectorAll(".fc-daygrid-body tr"); // 주 줄들 (4~6개)
    setWeekLayout({
      header: place(monthView.querySelector(".fc-col-header")),
      weeks: [...rows].map((row) => ({
        weekStart: row.querySelector("[data-date]").dataset.date, // 줄 첫 칸 = 일요일 "2026-11-22"
        ...place(row),
      })),
    });
  }

  // 카드 폭이 바뀌면(페이지 스크롤바가 생기거나 사라질 때 등) 달력 폭도 다시 맞춘다.
  // FullCalendar는 창 크기 변화만 알아채서, 안 맞추면 오른쪽 열이 조금 비어 보인다.
  const cardRef = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      calendarRef.current?.getApi().updateSize();
      measureWeeks(); // 크기가 바뀌면 줄 높이도 바뀌니 다시 재기
    });
    observer.observe(cardRef.current);
    observer.observe(gridRef.current); // 달력 상자도 지켜보기 (주간 열이 생기면 달력 폭이 줄어듦, 칩이 늘면 줄이 높아짐)
    return () => observer.disconnect(); // 페이지를 떠나면 지켜보기 끝
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.columns}>
        <section ref={cardRef} className={`${cardStyles.card} ${styles.calendar}`}>
          <CalendarHeader
            title={title}
            currentView={currentView}
            onViewChange={handleViewChange}
            onPrev={() => api().prev()} // 이전 달·주·하루로 (보기에 따라)
            onNext={() => api().next()} // 다음 달·주·하루로
            onToday={() => {
              api().today(); // 오늘이 있는 기간으로
              setSelectedDate(formatDate()); // 우측 패널도 오늘로 (명세 TodayButton)
            }}
            // [+ 일정 추가] (노션 명세 AddEventButton, 위치는 다른 캘린더 앱처럼 머리 오른쪽)
            // shortcut: PR ③에서 기본 날짜를 오늘 → 선택일(selectedDate)로
            onAdd={() => setAddKind("event")} // 일정 탭부터, 날짜는 선택한 날
          />
          {/* 일·주는 24시간이라 높이를 고정하고 안에서 스크롤 (구글·애플 캘린더처럼), 월은 내용 높이 */}
          <div className={styles.gridRow}>
            <div ref={gridRef} className={isMonth ? styles.grid : `${styles.grid} ${styles.timeGrid}`}>
              <FullCalendar
                ref={calendarRef} // 손잡이 연결
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                locale={koLocale}
                firstDay={0} // 일요일 시작 (홈 주간 띠와 같게)
                height={isMonth ? "auto" : "100%"} // 일·주는 위 .timeGrid 높이를 꽉 채움
                fixedWeekCount={false}
                headerToolbar={false} // 기본 머리 끄기 (위 CalendarHeader 사용)
                datesSet={(info) => {
                  setTitle(info.view.title); // 달이 바뀔 때마다 제목 갱신
                  requestAnimationFrame(measureWeeks); // 다른 달로 넘어가면 주 날짜가 바뀌니 다시 재기 (달력이 다 그려진 다음 틈에)
                }}
                dayCellContent={(arg) => arg.dayNumberText.replace("일", "")}
                dayHeaderFormat={isMonth ? { weekday: "short" } : { weekday: "short", day: "numeric" }} // 주·일은 "25 (수)"
                allDayText="종일" // 일·주 맨 위 종일 줄
                slotDuration="01:00:00" // 1시간 칸
                slotLabelFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }} // "09:00"
                scrollTime="08:00:00" // 열면 8시가 맨 위 (새벽은 위로 스크롤)
                nowIndicator // 지금 시각 빨간 선
                slotEventOverlap={false} // 같은 시간 일정은 겹쳐 깔지 않고 나란히 (구글 캘린더처럼)
                events={[...events.map(toCalendarEvent), ...todos.map(toCalendarTodo)]} // 일정 + 할 일
                eventOrder="kind,isCompleted,start,title" // 칸 안 순서: 일정 → 미완료 할 일 → 완료 할 일
                dayMaxEventRows={3} // 월 칸에 3줄까지 ("+N개"도 한 줄로 셈 → 칩 4개 이상이면 2개 + "+2개"), 주 줄 높이가 모두 같게
                eventDisplay="block" // 시간 있는 일정도 점이 아니라 칩 모양으로
                eventTimeFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }} // "14:00"
                // 칩 글자: 제목 먼저, 시각은 뒤에 작게 ("팀 회의 14:00"). 종일은 시각 없음
                eventContent={(arg) => (
                  <span className={styles.chipText}>
                    {/* 할 일이면 앞에 ○ (누르면 완료 — 아래 eventClick에서 처리) */}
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
                    {/* 시각은 칩에 안 넣음: 월은 칸이 좁아 제목이 잘리고, 일·주는 눈금이 이미 시간 — 시각은 패널·상세 창에서 */}
                  </span>
                )}
                // 칸 클릭 = 그날 선택 (추가는 머리·패널 버튼). 시간 칸은 dateStr에 시각까지 와서 날짜 10글자만
                dateClick={(info) => setSelectedDate(info.dateStr.slice(0, 10))}
                // "+N 개" = 그날 선택 + 그날 전체 목록 팝업 (구글 캘린더처럼).
                // 아무것도 안 돌려주면 FullCalendar가 기본 팝업을 띄운다 (FullCalendar 코드에서 확인)
                moreLinkClick={(info) => {
                  setSelectedDate(formatDate(info.date));
                }}
                dayCellClassNames={(arg) => (formatDate(arg.date) === selectedDate ? styles.selectedDay : "")}
                eventClick={(info) => {
                  const { kind, todoId } = info.event.extendedProps;
                  if (kind === "todo") {
                    // FullCalendar가 칩 클릭을 먼저 받아서, ○ 안을 눌렀는지 여기서 본다
                    if (info.jsEvent.target.closest("[data-todo-check]")) toggleTodo(todoId);
                    else setDetailTodoId(todoId); // ○ 밖(제목)을 누르면 상세 창
                    return;
                  }
                  setDetailEventId(Number(info.event.id)); // 일정 칩 → 상세 창 (FullCalendar id는 글자라 숫자로)
                }}
              />
            </div>
            {/* 주간 열은 월 보기에서만 (명세) */}
            {isMonth && weekLayout && <WeekStatusColumn header={weekLayout.header} weeks={weekLayout.weeks} />}
          </div>
          <CategoryLegend />
        </section>
        <DatePanel
          key={selectedDate} // 날짜가 바뀌면 새로 그려서 "더 보기" 펼침이 다시 접힘
          date={selectedDate}
          onPrev={() => moveSelectedDate(-1)}
          onNext={() => moveSelectedDate(1)}
          onOpenEvent={setDetailEventId} // 패널 일정 줄 → 상세 창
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

      {/* 머리 ⊕ 추가: 탭으로 일정 ↔ 할 일 창 바꾸기 (패널 + 버튼은 탭 없이 바로) */}
      {addKind === "event" && (
        <EventFormModal date={selectedDate} kindTabs={kindTabs} onClose={() => setAddKind(null)} />
      )}
      {addKind === "todo" && (
        <TodoFormModal date={selectedDate} kindTabs={kindTabs} onClose={() => setAddKind(null)} />
      )}

      {detailEvent && (
        <EventDetailModal
          event={detailEvent}
          categoryName={categories.find((category) => category.id === detailEvent.categoryId)?.name}
          onClose={() => setDetailEventId(null)}
          onEdit={() => openEventEdit(detailEvent)}
          onDelete={() => handleEventDelete(detailEvent)}
        />
      )}

      {detailTodo && (
        <TodoDetailModal
          todo={detailTodo}
          categoryName={categories.find((category) => category.id === detailTodo.categoryId)?.name}
          onClose={() => setDetailTodoId(null)}
          onEdit={() => openTodoEdit(detailTodo)}
          onDelete={() => handleTodoDelete(detailTodo)}
        />
      )}

      {/* 열 때마다 새로 그려서 입력칸이 깨끗하게 시작된다. 추가면 날짜 = 선택한 날 */}
      {isTodoFormOpen && (
        <TodoFormModal todo={editingTodo} date={selectedDate} onClose={() => setIsTodoFormOpen(false)} />
      )}
    </div>
  );
}
