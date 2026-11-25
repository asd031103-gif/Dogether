import { mockGoals } from "../data/goalMockData";

// 목표 목록 읽기: 태규님 GoalPage와 같은 저장 칸(dogether-goals)에서 꺼냄
// shortcut: 태규님이 목표 Context를 만들면 그걸로 교체
export function loadGoals() {
  try {
    const saved = JSON.parse(localStorage.getItem("dogether-goals"));
    if (Array.isArray(saved)) return saved;
  } catch {
    // 저장값이 깨졌으면 목업으로
  }
  return mockGoals;
}
