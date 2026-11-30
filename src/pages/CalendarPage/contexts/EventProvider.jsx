import { useEffect, useMemo, useState } from "react";
import { EventContext } from "./eventContext";
import { initialEvents } from "../../../data/eventData";
import { useSocial } from "../../../contexts/socialContext";

const EVENTS_KEY = "dogether-events";

// 저장된 일정 불러오기
function loadEvents() {
  try {
    const saved = localStorage.getItem(EVENTS_KEY);
    return withDemoUser(saved ? JSON.parse(saved) : initialEvents);
  } catch {
    return withDemoUser(initialEvents);
  }
}

function withDemoUser(events) {
  return events.map((event) => (event.userId === 1 ? { ...event, userId: 101 } : event));
}

export default function EventProvider({ children }) {
  const { currentUserId } = useSocial();
  const [events, setEvents] = useState(loadEvents());
  const myEvents = useMemo(() => events.filter((event) => event.userId === currentUserId), [events, currentUserId]);

  useEffect(() => {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  }, [events]);

  // 일정 추가
  function addEvent(eventInput) {
    if (!eventInput.title || !eventInput.title.trim()) return;

    setEvents((prev) => {
      const id = Math.max(0, ...prev.map((event) => event.id)) + 1;
      return [
        ...prev,
        {
          userId: currentUserId,
          isAllDay: false,
          categoryId: null,
          ...eventInput,
          id,
        },
      ];
    });
  }

  // 일정 수정
  function updateEvent(id, changes) {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...changes, id } : event))
    );
  }

  // 일정 삭제
  function deleteEvent(id) {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  }

  return (
    <EventContext.Provider value={{ events: myEvents, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventContext.Provider>
  );
}
