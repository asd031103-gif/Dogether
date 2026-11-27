import { formatDate } from "../../../utils/date";

// 2026-11-26 보상 시스템: 히든 메달 3개 (유빈) — 주제 "날짜와 딱 맞추기" (할 일 = 개수, 타이머 = 길이, 목표 = 마감일), 그림은 금빛 달력 하나
// id: 191 할 일, 291 타이머, 391 목표

export const hiddenMedals = [
  {
    id: 191,
    group: "todo",
    isHidden: true,
    name: "날짜만큼 완료",
    description: "12월엔 하루 딱 12개 완료",
    badgeText: "개수",
    isEarned: (data) => {
      // 날짜별 완료 개수를 세서, 그날 개수가 그 달 숫자와 같은 날이 있는지
      const counts = {};
      for (let i = 0; i < data.todos.length; i++) {
        const todo = data.todos[i];
        if (todo.isCompleted && todo.completedAt) {
          const day = todo.completedAt.slice(0, 10);
          counts[day] = (counts[day] || 0) + 1;
        }
      }
      const matched = Object.keys(counts).filter((day) => counts[day] === Number(day.slice(5, 7)));
      return matched.length > 0;
    },
  },
  {
    id: 291,
    group: "timer",
    isHidden: true,
    name: "날짜만큼 집중",
    description: "12월 27일엔 딱 12분 27초 집중",
    badgeText: "기록",
    isEarned: (data) => {
      const matched = data.timerRecords.filter((record) => {
        const date = formatDate(new Date(record.startedAt));
        const month = Number(date.slice(5, 7));
        const day = Number(date.slice(8, 10));
        return record.durationSeconds === month * 60 + day;
      });
      return matched.length > 0;
    },
  },
  {
    id: 391,
    group: "goal",
    isHidden: true,
    name: "마감일 딱 달성",
    description: "12월 27일 마감이면 그날 딱 100% 달성",
    badgeText: "D-day",
    isEarned: (data) => {
      const today = formatDate();
      const matched = data.goals.filter(
        (goal) => goal.endDate === today && data.getProgress(goal).progressRate >= 100,
      );
      return matched.length > 0;
    },
  },
];
