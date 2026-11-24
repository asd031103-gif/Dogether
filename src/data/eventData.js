import { formatDate } from "../utils/date";

// 오늘에서 n일 뒤 날짜 "YYYY-MM-DD" (음수면 n일 전)
function dayFromToday(n) {
  const date = new Date();
  date.setDate(date.getDate() + n);
  return formatDate(date);
}

// 처음 실행할 때 보여줄 예시 일정 (캘린더 전용 데이터)
export const initialEvents = [
  {
    id: 1,
    ownerId: 1,
    title: "팀 회의",
    startAt: `${dayFromToday(0)}T14:00:00`,
    endAt: `${dayFromToday(0)}T15:30:00`,
    isAllDay: false,
    categoryId: 4, // 업무
  },
  {
    id: 2,
    ownerId: 1,
    title: "중간고사",
    startAt: `${dayFromToday(3)}T00:00:00`,
    endAt: `${dayFromToday(3)}T23:59:00`,
    isAllDay: true,
    categoryId: 1, // 공부
  },
  {
    id: 3,
    ownerId: 1,
    title: "가족 여행",
    startAt: `${dayFromToday(7)}T00:00:00`,
    endAt: `${dayFromToday(9)}T23:59:00`,
    isAllDay: true,
    categoryId: null, // 카테고리 없음 → "기타" 색으로 보이게 할 예정
  },
];
