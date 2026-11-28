// 2026-11-26 보상 시스템: 목표 기본 메달 3개 (태규님) — 이름·숫자·조건 수정해 주세요, id는 301~303
// 메달 모양은 todoMedals.js 위 설명 참고
export const goalMedals = [
  { id: 301, group: "goal", isHidden: false, name: "첫 목표 달성", description: "목표 1개 달성하기", badgeText: "1", isEarned: () => false },
  { id: 302, group: "goal", isHidden: false, name: "목표 3개 달성", description: "목표 3개 달성하기", badgeText: "3", isEarned: () => false },
  { id: 303, group: "goal", isHidden: false, name: "목표 10개 달성", description: "목표 10개 달성하기", badgeText: "10", isEarned: () => false },
];
