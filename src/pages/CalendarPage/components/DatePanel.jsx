import { useState } from "react";
import Button from "../../../components/common/ui/Button"; // 팀 공통 버튼
import { useCategories, useTodos } from "../../../contexts/todoContext";
import { getCategoryStyleKey } from "../../../data/todoData";
import { formatDate, formatMonthDay, isTodoInRange } from "../../../utils/date";
import TodoItem from "../../TodoPage/components/TodoItem"; // 홈과 같은 할 일 줄
import { useEvents } from "../contexts/eventContext";
import { ChevronIcon } from "./CalendarHeader";
import GoalPanel from "./GoalPanel"; // 목표 칸 (오늘 기준)
import InfoIcon from "../../TodoPage/components/InfoIcon";
import styles from "./DatePanel.module.css";

// 일정·할 일은 묶음마다 3개까지만, 넘치면 "+N개 더 보기" (달력 칸 "+N개"와 같은 규칙 — 패널이 화면 밖으로 길어지지 않게)
const VISIBLE_COUNT = 3;

// [+ 2개 더 보기] ↔ [접기]
function MoreButton({ total, isOpen, onToggle }) {
  if (total <= VISIBLE_COUNT) return null; // 3개 이하면 버튼 없음
  return (
    <button type="button" className={styles.more} onClick={onToggle}>
      {isOpen ? "접기" : `+ ${total - VISIBLE_COUNT}개 더 보기`}
    </button>
  );
}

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

  // 펼침 상태 (날짜를 바꾸면 CalendarPage가 key로 패널을 새로 그려서 다시 접힘)
  const [isEventsOpen, setIsEventsOpen] = useState(false);
  const [isTodosOpen, setIsTodosOpen] = useState(false);
  const shownEvents = isEventsOpen ? dayEvents : dayEvents.slice(0, VISIBLE_COUNT);
  const shownTodos = isTodosOpen ? dayTodos : dayTodos.slice(0, VISIBLE_COUNT); // 미완료가 앞이라 할 일이 먼저 보임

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
            {shownEvents.map((event) => (
              <li key={event.id}>
                {/* 줄 전체가 버튼: 누르면 일정 수정 창. [제목] [카테고리 알약] ··· [시각] — 할 일 줄과 같은 순서 */}
                <button type="button" className={styles.eventRow} onClick={() => onOpenEvent(event.id)}>
                  {/* 카테고리 색 점 (명세: 색 점·제목·시간·카테고리) */}
                  <span className={`${styles.dot} ${styles[getCategoryStyleKey(event.categoryId)]}`} aria-hidden="true" />
                  <span className={styles.eventTitle}>{event.title}</span>
                  <span className={`${styles.category} ${styles[getCategoryStyleKey(event.categoryId)]}`}>
                    {getCategoryName(event.categoryId) ?? "기타"}
                  </span>
                  {/* 메모가 있으면 아이콘만 (내용은 눌러서 수정 창에서) */}
                  {event.memo && (
                    <span className={styles.memoIcon} title={event.memo} role="img" aria-label="메모 있음">
                      <InfoIcon name="memo" className={styles.memoSvg} /> {/* 할 일 줄과 같은 회색 메모 아이콘 */}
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
                isCompact // 패널이 좁아서 2줄 (한 줄이면 제목이 밀려 안 보이고 시간·중요도가 겹침)
                onOpen={() => onOpenTodo(todo.id)} // 제목 클릭 → 홈과 같은 상세 창
              />
            ))}
          </ul>
        )}
        <MoreButton total={dayTodos.length} isOpen={isTodosOpen} onToggle={() => setIsTodosOpen(!isTodosOpen)} />
      </section>

      <GoalPanel /> {/* 선택 날짜(date)를 안 넘김 → 날짜를 바꿔도 목표는 오늘 기준 그대로 (명세) */}
    </aside>
  );
}
