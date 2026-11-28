// 2026-11-26 보상 시스템: 등급 (완료한 할 일 개수, notes/보상 시스템 등급 정리.md)
import { formatDate } from "../../../utils/date";

export const STAGES = [
  { name: "학생", grades: ["20점", "40점", "60점", "80점", "100점"] },
  { name: "대학생", grades: ["C", "B", "B+", "A", "A+"] },
  { name: "취준생", grades: ["서류 합격", "필기 합격", "1차 면접", "최종 면접", "최종 합격"] },
  { name: "직장인", grades: ["사원", "주임", "대리", "과장", "부장"] },
  { name: "임원", grades: ["이사", "상무", "전무", "사장", "회장"] },
];

const LAST_LEVEL = 24;
const DAILY_LIMIT = 10;

function getStepSize(level) {
  return 5 + level;
}

export function countGradePoints(todos) {
  const countByDay = {};
  for (let i = 0; i < todos.length; i++) {
    const todo = todos[i];
    if (todo.isCompleted && todo.completedAt) {
      const day = todo.completedAt.slice(0, 10);
      countByDay[day] = (countByDay[day] || 0) + 1;
    }
  }

  let total = 0;
  for (const day in countByDay) {
    total += Math.min(countByDay[day], DAILY_LIMIT);
  }
  return total;
}

export function getGrade(todos) {
  let points = countGradePoints(todos);
  let level = 0;
  while (level < LAST_LEVEL && points >= getStepSize(level)) {
    points -= getStepSize(level);
    level += 1;
  }

  const stageIndex = Math.floor(level / 5);
  const gradeIndex = level % 5;
  const stage = STAGES[stageIndex];
  const isMax = level === LAST_LEVEL;
  const need = getStepSize(level);

  // 오늘 완료가 하루 한도(10개)를 채우면 더 체크해도 점수가 안 오르니 안내 (2026-11-27)
  const today = formatDate();
  const todayCount = todos.filter((todo) => todo.isCompleted && todo.completedAt && todo.completedAt.startsWith(today)).length;
  const isDailyFull = !isMax && todayCount >= DAILY_LIMIT;

  let nextText = "최고 등급이에요";
  if (isDailyFull) {
    nextText = `오늘 점수 다 모았어요 (${DAILY_LIMIT}/${DAILY_LIMIT})`;
  } else if (!isMax) {
    const nextName = gradeIndex === 4 ? "다음 시기" : stage.grades[gradeIndex + 1];
    nextText = `${nextName}까지 할 일 ${need - points}개`;
  }

  return {
    level: level + 1,
    stageIndex,
    gradeIndex,
    stageName: stage.name,
    gradeName: stage.grades[gradeIndex],
    progressPercent: isMax ? 100 : Math.round((points / need) * 100),
    nextText,
    isMax,
    isDailyFull,
  };
}
