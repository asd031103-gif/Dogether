import { formatDate } from "../../../utils/date";

// 2026-11-26 보상 시스템: 히든 메달 3개 (유빈) — 주제 "날짜와 딱 맞추기", 그림은 금빛 달력 하나
// id: 191 할 일, 291 타이머, 391 목표

export const hiddenMedals = [
  {
    id: 191,
    group: "todo",
    isHidden: true,
    name: "날짜 시각 완료",
    description: "11월 3일 11시 3분처럼, 날짜와 같은 시각에 할 일 완료",
    badgeText: "시각",
    isEarned: (data) => {
      const matched = data.todos.filter((todo) => {
        if (!todo.isCompleted || !todo.completedAt) return false;
        const month = Number(todo.completedAt.slice(5, 7));
        const day = Number(todo.completedAt.slice(8, 10));
        const hour = Number(todo.completedAt.slice(11, 13));
        const minute = Number(todo.completedAt.slice(14, 16));
        return hour === month && minute === day;
      });
      return matched.length > 0;
    },
  },
  {
    id: 291,
    group: "timer",
    isHidden: true,
    name: "날짜만큼 집중",
    description: "11월 3일에 11분 3초처럼, 날짜와 같은 길이로 집중",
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
    description: "목표 마감일 당일에 100% 달성",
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
