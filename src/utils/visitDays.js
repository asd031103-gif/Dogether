import { formatDate } from "./date";

// 접속한 날 기록 (홈 주간 띠 "이번 주 N일 접속 · N일 연속"에 씀, 팀 합의 2026-11-21)
// shortcut: 브라우저에만 저장하고 사용자 구분 없음, useCurrentUser(Q5) 나오면 키에 사용자 id를 붙인다
const VISITS_KEY = "dogether-visit-dates";
const MAX_DAYS = 400; // 1년 넘는 연속도 셀 수 있게, 저장소가 끝없이 커지지 않게

// 오늘(로컬 날짜)을 기록하고, 기록된 날짜 배열을 돌려준다. 같은 날 여러 번 불러도 한 번만 들어간다.
export function recordVisit(today = formatDate()) {
  let dates = [];
  try {
    const saved = JSON.parse(localStorage.getItem(VISITS_KEY));
    if (Array.isArray(saved)) dates = saved;
  } catch {
    // 저장값이 깨졌으면 새로 시작
  }

  if (!dates.includes(today)) {
    dates = [...dates, today].sort().slice(-MAX_DAYS);
    try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(dates));
    } catch {
      // 저장이 막힌 브라우저(시크릿 모드 등)여도 오늘은 화면에 보이게 그대로 돌려준다
    }
  }
  return dates;
}
