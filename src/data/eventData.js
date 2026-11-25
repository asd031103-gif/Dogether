import { formatDate } from "../utils/date";

// 오늘에서 n일 뒤 날짜 "YYYY-MM-DD" (음수면 n일 전)
function dayFromToday(n) {
  const date = new Date();
  date.setDate(date.getDate() + n);
  return formatDate(date);
}

// 처음 실행할 때 보여줄 예시 일정 (캘린더 전용 데이터)
// 1차는 하루짜리만 (명세). 종일 = 그날 00:00 ~ 다음 날 00:00 (끝은 포함 안 함, 명세 제안)
export const initialEvents = [
  {
    id: 1,
    userId: 1,
    title: "팀 회의",
    startAt: `${dayFromToday(0)}T14:00:00`,
    endAt: `${dayFromToday(0)}T15:30:00`,
    isAllDay: false,
    categoryId: 4, // 업무
  },
  {
    id: 2,
    userId: 1,
    title: "중간고사",
    startAt: `${dayFromToday(3)}T00:00:00`,
    endAt: `${dayFromToday(4)}T00:00:00`,
    isAllDay: true,
    categoryId: 1, // 공부
  },
  {
    id: 3,
    userId: 1,
    title: "친구 생일",
    startAt: `${dayFromToday(7)}T00:00:00`,
    endAt: `${dayFromToday(8)}T00:00:00`,
    isAllDay: true,
    categoryId: null, // 카테고리 없음 → "기타" 색
  },
];
