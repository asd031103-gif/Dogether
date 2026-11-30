import { mockGoals } from "../data/goalMockData";

export function loadGoals() {
  try {
    const saved = JSON.parse(localStorage.getItem("dogether-goals"));
    if (Array.isArray(saved)) return saved;
  } catch {
    // 저장값 오류
  }
  return mockGoals;
}
