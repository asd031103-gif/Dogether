import { formatDate } from "./date";

const VISITS_KEY = "dogether-visit-dates";
const MAX_DAYS = 400;

// 오늘 접속 기록
// 참고: MDN localStorage - https://developer.mozilla.org/ko/docs/Web/API/Window/localStorage
export function recordVisit(today = formatDate()) {
  let dates = [];
  try {
    const saved = JSON.parse(localStorage.getItem(VISITS_KEY));
    if (Array.isArray(saved)) dates = saved;
  } catch {
    // 저장값 오류
  }

  if (!dates.includes(today)) {
    dates = [...dates, today].sort().slice(-MAX_DAYS);
    try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(dates));
    } catch {
      // 저장 실패
    }
  }
  return dates;
}
