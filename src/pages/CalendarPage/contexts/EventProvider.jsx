import { useEffect, useMemo, useState } from "react";
import { EventContext } from "./eventContext";
import { initialEvents } from "../../../data/eventData";
import { useSocial } from "../../../contexts/socialContext";

const EVENTS_KEY = "dogether-events";

// 브라우저에 저장된 일정이 있으면 불러오고, 없으면 예시 데이터로 시작
function loadEvents() {
  try {
    const saved = localStorage.getItem(EVENTS_KEY);
    return withDemoUser(saved ? JSON.parse(saved) : initialEvents);
  } catch {
    return withDemoUser(initialEvents);
  }
}

// 사용자 구분 전 일정(userId 1)은 테스트 사용자 A(101) 것 (TodoProvider와 같은 규칙)
function withDemoUser(events) {
  return events.map((event) => (event.userId === 1 ? { ...event, userId: 101 } : event));
}

export default function EventProvider({ children }) {
  const { currentUserId } = useSocial();
  const [events, setEvents] = useState(loadEvents);
  // 캘린더에는 지금 사용자 일정만 (할 일과 같게)
  const myEvents = useMemo(() => events.filter((event) => event.userId === currentUserId), [events, currentUserId]);

  // events가 바뀔 때마다 브라우저에 저장
  useEffect(() => {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  }, [events]);

  function addEvent(eventInput) {
    if (!eventInput.title?.trim()) return; // 제목 없으면 추가하지 않음

    setEvents((prev) => {
      // 일정은 다른 기능이 id로 가리키지 않아서, 가장 큰 id + 1이면 충분하다
      const id = Math.max(0, ...prev.map((event) => event.id)) + 1;
      return [
        ...prev,
        {
          userId: currentUserId, // Q1 확정: ownerId 아님
          isAllDay: false,
          categoryId: null,
          ...eventInput,
          id,
        },
      ];
    });
  }

  function updateEvent(id, changes) {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...changes, id } : event))
    );
  }

  function deleteEvent(id) {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  }

  return (
    <EventContext.Provider value={{ events: myEvents, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventContext.Provider>
  );
}
