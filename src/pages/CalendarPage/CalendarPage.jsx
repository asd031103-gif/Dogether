import { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction"; // 날짜·칩 클릭용
import koLocale from "@fullcalendar/core/locales/ko";
import cardStyles from "../../components/common/ui/Card.module.css";
import Button from "../../components/common/ui/Button"; // 공통 버튼
import CalendarHeader from "./components/CalendarHeader";
import CategoryLegend from "./components/CategoryLegend";
import EventFormModal from "./components/EventFormModal";
import EventProvider from "./contexts/EventProvider";
import { useEvents } from "./contexts/eventContext";
import { formatDate } from "../../utils/date";
import { categoryStyleKeys } from "../../data/todoData";
import styles from "./CalendarPage.module.css";

// 우리 일정 → FullCalendar가 읽는 모양
function toCalendarEvent(event) {
  const colorKey = categoryStyleKeys[event.categoryId] ?? "etc"; // 없으면 "기타" 색

  // 종일은 "그날 00:00 ~ 다음 날 00:00"으로 저장해서 FullCalendar 방식과 같다 → 그대로 넘긴다
  return {
    id: String(event.id),
    title: event.title,
    start: event.startAt,
    end: event.endAt,
    allDay: event.isAllDay,
    classNames: [styles.chip, styles[colorKey]],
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
  const { events } = useEvents(); // 저장소에서 일정 목록 꺼내기
  const calendarRef = useRef(null); // 달력을 직접 조종할 손잡이 (이전·다음·오늘)
  const [title, setTitle] = useState(""); // 머리에 보일 "2026년 11월"

  // 일정 폼 (노션 명세 calendarUiState 이름 그대로)
  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null); // null이면 추가 모드
  const [formDate, setFormDate] = useState(formatDate()); // 추가할 때 처음 채울 날짜
  const selectedEvent = events.find((event) => event.id === selectedEventId);

  // 일정 추가 창 열기 (날짜 칸 클릭·[+ 일정 추가] 버튼이 같이 쓴다)
  function openAddForm(dateText) {
    setSelectedEventId(null); // 추가 모드
    setFormDate(dateText); // 창에 처음 채울 날짜 "2026-11-26"
    setIsEventFormOpen(true);
  }

  // 손잡이로 FullCalendar 조종 도구(api)를 꺼낸다
  const api = () => calendarRef.current.getApi();

  return (
    <div className={styles.page}>
      <div className={styles.columns}>
        <section className={`${cardStyles.card} ${styles.calendar}`}>
          <CalendarHeader
            title={title}
            onPrev={() => api().prev()} // 이전 달로
            onNext={() => api().next()} // 다음 달로
            onToday={() => api().today()} // 오늘이 있는 달로
          />
          <FullCalendar
            ref={calendarRef} // 손잡이 연결
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            locale={koLocale}
            firstDay={0} // 일요일 시작 (홈 주간 띠와 같게)
            height="auto"
            fixedWeekCount={false}
            headerToolbar={false} // 기본 머리 끄기 (위 CalendarHeader 사용)
            datesSet={(info) => setTitle(info.view.title)} // 달이 바뀔 때마다 제목 갱신
            dayCellContent={(arg) => arg.dayNumberText.replace("일", "")}
            events={events.map(toCalendarEvent)}
            eventDisplay="block" // 시간 있는 일정도 점이 아니라 칩 모양으로
            eventTimeFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }} // "14:00"
            // 칩 글자: 제목 먼저, 시각은 뒤에 작게 ("팀 회의 14:00"). 종일은 시각 없음
            eventContent={(arg) => (
              <span className={styles.chipText}>
                <span className={styles.chipTitle}>{arg.event.title}</span>
                {arg.timeText && <span className={styles.chipTime}>{arg.timeText}</span>}
              </span>
            )}
            // shortcut: PR ③에서 날짜 클릭은 "그날 선택"으로 바뀌고, 추가는 패널 "+ 일정" 버튼으로 옮긴다
            dateClick={(info) => openAddForm(info.dateStr)}
            eventClick={(info) => {
              setSelectedEventId(Number(info.event.id)); // FullCalendar id는 글자라 숫자로
              setIsEventFormOpen(true);
            }}
          />
          {/* 달력 아래: [범례 ......] [+ 일정 추가] (노션 명세 AddEventButton) */}
          <div className={styles.footer}>
            <CategoryLegend />
            {/* shortcut: PR ③에서 기본 날짜를 오늘 → 선택일(selectedDate)로 */}
            <Button variant="secondary" onClick={() => openAddForm(formatDate())}>
              + 일정 추가
            </Button>
          </div>
        </section>
        <aside className={cardStyles.card}>날짜 패널 자리</aside>
      </div>

      {isEventFormOpen && (
        <EventFormModal
          event={selectedEvent}
          date={formDate}
          onClose={() => setIsEventFormOpen(false)}
        />
      )}
    </div>
  );
}