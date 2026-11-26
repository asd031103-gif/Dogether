// 2026-11-26 보상 시스템: 타이머 기본 메달 3개 (창호님) — 이름·숫자·조건 수정해 주세요, id는 201~203
// 메달 모양은 todoMedals.js 위 설명 참고
export const timerMedals = [
  { id: 201, group: "timer", isHidden: false, name: "첫 집중", description: "타이머로 1번 집중하기", badgeText: "1", isEarned: () => false },
  { id: 202, group: "timer", isHidden: false, name: "누적 10시간", description: "집중 10시간 채우기", badgeText: "10", isEarned: () => false },
  { id: 203, group: "timer", isHidden: false, name: "하루 3시간", description: "하루 3시간 집중하기", badgeText: "3", isEarned: () => false },
];
