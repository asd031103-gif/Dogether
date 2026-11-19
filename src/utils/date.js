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
