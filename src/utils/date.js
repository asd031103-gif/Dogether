// 날짜 -> "YYYY-MM-DD"
// toISOString은 UTC라 하루 밀려서 직접 만듦
// 참고: MDN toISOString - https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString
export function formatDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function nextDay(dateText) {
  return addDays(dateText, 1);
}

// 날짜 더하기
export function addDays(dateText, days) {
  const date = new Date(`${dateText}T00:00:00`);
  date.setDate(date.getDate() + days);
  return formatDate(date);
}

export function formatDateTime(date = new Date()) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${formatDate(date)}T${hours}:${minutes}:${seconds}`;
}

export function getRemainingDays(endDate) {
  const end = new Date(`${endDate}T00:00:00`);
  const today = new Date(`${formatDate()}T00:00:00`);
  return Math.round((end - today) / (1000 * 60 * 60 * 24));
}

// 이번 주 일~토 날짜
export function getWeekDates(base = new Date()) {
  const sunday = new Date(base);
  sunday.setDate(base.getDate() - base.getDay());

  const dates = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(sunday);
    day.setDate(sunday.getDate() + i);
    dates.push(formatDate(day));
  }
  return dates;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function formatDateWithWeekday(date) {
  const [year, month, day] = date.split("-");
  const weekday = WEEKDAYS[new Date(`${date}T00:00:00`).getDay()];
  return `${year}.${month}.${day} (${weekday})`;
}

export function formatMonthDay(date, withWeekday = true) {
  const [, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(`${date}T00:00:00`).getDay()];
  return withWeekday ? `${month}월 ${day}일 (${weekday})` : `${month}월 ${day}일`;
}

// 기간 안에 있는 할 일인지
export function isTodoInRange(todo, start, end) {
  return (todo.startDate || todo.dueDate) <= end && todo.dueDate >= start;
}

// 오늘/이번 주/이번 달 범위
export function getPeriodRange(period, base = new Date()) {
  if (period === "week") {
    const week = getWeekDates(base);
    return { start: week[0], end: week[6] };
  }
  if (period === "month") {
    const first = new Date(base.getFullYear(), base.getMonth(), 1);
    const last = new Date(base.getFullYear(), base.getMonth() + 1, 0);
    return { start: formatDate(first), end: formatDate(last) };
  }
  const today = formatDate(base);
  return { start: today, end: today };
}

export function formatPeriodLabel(period, base = new Date()) {
  const { start, end } = getPeriodRange(period, base);
  if (period === "today") return formatMonthDay(start);
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  const endText = sameMonth ? `${Number(end.slice(8))}일` : formatMonthDay(end, false);
  return `${formatMonthDay(start, false)} – ${endText}`;
}

export function formatDuration(seconds) {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours && minutes) return `${hours}시간 ${minutes}분`;
  if (hours) return `${hours}시간`;
  return minutes ? `${minutes}분` : "";
}
