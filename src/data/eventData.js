import { formatDate } from "../utils/date";

function dayFromToday(n) {
  const date = new Date();
  date.setDate(date.getDate() + n);
  return formatDate(date);
}

export const initialEvents = [
  {
    id: 1,
    userId: 1,
    title: "팀 회의",
    startAt: `${dayFromToday(0)}T14:00:00`,
    endAt: `${dayFromToday(0)}T15:30:00`,
    isAllDay: false,
    categoryId: 4,
  },
  {
    id: 2,
    userId: 1,
    title: "중간고사",
    startAt: `${dayFromToday(3)}T00:00:00`,
    endAt: `${dayFromToday(4)}T00:00:00`,
    isAllDay: true,
    categoryId: 1,
  },
  {
    id: 3,
    userId: 1,
    title: "친구 생일",
    startAt: `${dayFromToday(7)}T00:00:00`,
    endAt: `${dayFromToday(8)}T00:00:00`,
    isAllDay: true,
    categoryId: null,
  },
];
