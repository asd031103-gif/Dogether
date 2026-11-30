// 2026-11-26 보상 시스템: 받은 메달 저장 [{ medalId, earnedAt }]
const STORAGE_KEY = "dogether-medals";

export function loadEarnedMedals(userId) {
  try {
    const records = JSON.parse(localStorage.getItem(STORAGE_KEY + "-" + userId));
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}

export function saveEarnedMedals(userId, medals) {
  localStorage.setItem(STORAGE_KEY + "-" + userId, JSON.stringify(medals));
}
