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
