// 2026-11-26 보상 시스템: 받은 메달 저장 [{ medalId, earnedAt }]
const STORAGE_KEY = "dogether-medals";

export function loadEarnedMedals() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveEarnedMedals(medals) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(medals));
}
