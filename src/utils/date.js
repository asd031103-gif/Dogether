// 날짜를 "2026-11-20" 형식(로컬 시간)으로 바꿔준다.
// toISOString()은 UTC라서 한국 시간 오전 9시 전에는 하루 전 날짜가 나오므로 쓰지 않는다.
export function formatDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// 일시를 "2026-11-20T10:00:00" 형식(로컬, Z 없음)으로 바꿔준다.
export function formatDateTime(date = new Date()) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${formatDate(date)}T${hours}:${minutes}:${seconds}`;
}


// "2026-11-23"까지 오늘부터 며칠 남았나 (지났으면 음수)
export function getRemainingDays(endDate) {
  const end = new Date(`${endDate}T00:00:00`);
  const today = new Date(`${formatDate()}T00:00:00`);
  return Math.round((end - today) / (1000 * 60 * 60 * 24));
}

// 기준 날짜가 들어 있는 주의 월~일 7일 ["2026-11-16", ..., "2026-11-22"]
export function getWeekDates(base = new Date()) {
  const monday = new Date(base);
  const dayIndex = (base.getDay() + 6) % 7; // getDay()는 일=0이라서 월=0 ~ 일=6으로 바꾼다
  monday.setDate(base.getDate() - dayIndex);

  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    return formatDate(day);
  });
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// "2026-11-21" → "2026.11.21 (토)"
export function formatDateWithWeekday(date) {
  const [year, month, day] = date.split("-");
  const weekday = WEEKDAYS[new Date(`${date}T00:00:00`).getDay()];
  return `${year}.${month}.${day} (${weekday})`;
}

// "2026-11-16" → "11월 16일 (월)" (요일 빼려면 withWeekday = false)
export function formatMonthDay(date, withWeekday = true) {
  const [, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(`${date}T00:00:00`).getDay()];
  return withWeekday ? `${month}월 ${day}일 (${weekday})` : `${month}월 ${day}일`;
}

// 할 일이 [start, end] 기간에 하루라도 걸치나? (기간 할 일: startDate ~ dueDate, 하루짜리: dueDate 하루)
// dueDate = 마감일(끝날). startDate는 기간 할 일만 있는 선택 필드 (홈·캘린더 전용, 통계·목표는 dueDate 그대로)
export function isTodoInRange(todo, start, end) {
  return (todo.startDate ?? todo.dueDate) <= end && todo.dueDate >= start;
}

// 기간의 첫날·마지막 날 { start: "2026-11-16", end: "2026-11-22" }
// period: "today" | "week"(월~일) | "month"
export function getPeriodRange(period, base = new Date()) {
  if (period === "week") {
    const week = getWeekDates(base);
    return { start: week[0], end: week[6] };
  }
  if (period === "month") {
    const first = new Date(base.getFullYear(), base.getMonth(), 1);
    const last = new Date(base.getFullYear(), base.getMonth() + 1, 0); // 다음 달 0일 = 이번 달 마지막 날
    return { start: formatDate(first), end: formatDate(last) };
  }
  const today = formatDate(base);
  return { start: today, end: today };
}

// 기간 부제: "11월 21일 (토)" / "11월 16일 – 22일" / "11월 30일 – 12월 6일"
export function formatPeriodLabel(period, base = new Date()) {
  const { start, end } = getPeriodRange(period, base);
  if (period === "today") return formatMonthDay(start);
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  const endText = sameMonth ? `${Number(end.slice(8))}일` : formatMonthDay(end, false);
  return `${formatMonthDay(start, false)} – ${endText}`;
}

// 초 → "1시간 30분" / "45분" / "2시간" (0이면 빈 글자)
export function formatDuration(seconds) {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours && minutes) return `${hours}시간 ${minutes}분`;
  if (hours) return `${hours}시간`;
  return minutes ? `${minutes}분` : "";
}
