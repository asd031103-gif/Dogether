import { useEffect } from "react";
import { useGoals } from "../../../contexts/goalContext";
import { useTodos } from "../../../contexts/todoContext";
import { formatDateTime } from "../../../utils/date";
import { useSocial } from "../../../contexts/socialContext";
import { getUserTimerRecords, loadTimerRecords } from "../../../utils/timerRecords";
import { getGrade } from "../utils/grade";
import { loadEarnedMedals, saveEarnedMedals } from "../utils/medalStore";
import { todoMedals } from "../utils/todoMedals";
import { timerMedals } from "../utils/timerMedals";
import { goalMedals } from "../utils/goalMedals";
import { hiddenMedals } from "../utils/hiddenMedals";

// 2026-11-26 보상 시스템: 등급 + 메달을 홈 화면에 넘겨 준다

const ALL_MEDALS = [...todoMedals, ...timerMedals, ...goalMedals, ...hiddenMedals];

const GROUPS = [
  { key: "todo", title: "할 일" },
  { key: "timer", title: "타이머" },
  { key: "goal", title: "목표" },
];

function readTimerRecords(userId) {
  try {
    return getUserTimerRecords(loadTimerRecords(), userId);
  } catch {
    return [];
  }
}

function getEarnedAt(earnedMedals, medalId) {
  const found = earnedMedals.filter((record) => record.medalId === medalId);
  return found.length > 0 ? found[0].earnedAt : null;
}

export default function useReward() {
  const { currentUserId } = useSocial();
  const { todos } = useTodos();
  const { myGoals, getProgress, getCompletedTogetherCount } = useGoals();
  const data = {
    todos, timerRecords: readTimerRecords(currentUserId), goals: myGoals, getProgress,
    completedTogetherCount: getCompletedTogetherCount(),
  };

  const savedMedals = loadEarnedMedals(currentUserId);
  const now = formatDateTime(); // 일시는 utils/date.js로 (팀 규칙)
  const newMedals = ALL_MEDALS.filter(
    (medal) => getEarnedAt(savedMedals, medal.id) === null && medal.isEarned(data),
  ).map((medal) => ({ medalId: medal.id, earnedAt: now }));
  const earnedMedals = [...savedMedals, ...newMedals];

  useEffect(() => {
    if (newMedals.length > 0) saveEarnedMedals(currentUserId, earnedMedals);
  });

  const medals = ALL_MEDALS.map((medal) => ({ ...medal, earnedAt: getEarnedAt(earnedMedals, medal.id) }));

  const recentMedals = [...earnedMedals]
    .reverse()
    .map((record) => medals.filter((medal) => medal.id === record.medalId)[0])
    .filter((medal) => medal)
    .slice(0, 3);

  const groups = GROUPS.map((group) => ({
    ...group,
    medals: medals.filter((medal) => medal.group === group.key),
  }));

  return { grade: getGrade(todos), recentMedals, groups };
}
