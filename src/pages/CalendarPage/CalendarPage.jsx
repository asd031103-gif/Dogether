import { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import koLocale from "@fullcalendar/core/locales/ko";
import cardStyles from "../../components/common/ui/Card.module.css";
import CalendarHeader from "./components/CalendarHeader";
import CategoryLegend from "./components/CategoryLegend";
import styles from "./CalendarPage.module.css";

export default function CalendarPage() {
  const calendarRef = useRef(null); // 달력을 직접 조종할 손잡이 (이전·다음·오늘)
  const [title, setTitle] = useState(""); // 머리에 보일 "2026년 11월"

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
            plugins={[dayGridPlugin]}
            initialView="dayGridMonth"
            locale={koLocale}
            firstDay={0} // 일요일 시작 (홈 주간 띠와 같게)
            height="auto"
            fixedWeekCount={false}
            headerToolbar={false} // 기본 머리 끄기 (위 CalendarHeader 사용)
            datesSet={(info) => setTitle(info.view.title)} // 달이 바뀔 때마다 제목 갱신
            dayCellContent={(arg) => arg.dayNumberText.replace("일", "")}
          />
          <CategoryLegend />
        </section>
        <aside className={cardStyles.card}>날짜 패널 자리</aside>
      </div>
    </div>
  );
}