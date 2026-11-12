import { useEffect, useState } from "react";
import { mockGoals } from "../../data/goalMockData";

import {
  mockTodos,
  mockGoalContributions,
  mockTimeRecords,
} from "../../data/goalTestData";

import { calculateGoalProgress } from "../../utils/goalProgress";
import GoalCard from "./components/GoalCard";
import GoalForm from "./components/GoalForm";

const GoalPage = () => {
  // 1. 저장된 목표 데이터 불러오기
  const [goals, setGoals] = useState(() => {
    const savedGoals = localStorage.getItem("dogether-goals");

    if (savedGoals !== null) {
      try {
        const parsed = JSON.parse(savedGoals);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (error) {
        console.error("목표 데이터 불러오기 실패:", error);
      }
    }

    return mockGoals;
  });

  // 2. 목표 데이터가 변경될 때마다 저장
  useEffect(() => {
    localStorage.setItem("dogether-goals", JSON.stringify(goals));
  }, [goals]);

  // 3. 수정 중인 목표 ID
  const [editingGoalId, setEditingGoalId] = useState(null);

  // 4. 목표 생성
  const handleAddGoal = (formData) => {
    const newGoal = {
      ...formData,
      id: crypto.randomUUID(),
      userId: 101,
      togetherGroupId: null,
    };

    setGoals((prev) => [...prev, newGoal]);
  };

  // 5. 목표 삭제
  const handleDeleteGoal = (goalId) => {
    const confirmed = window.confirm("정말 이 목표를 삭제하시겠습니까?");

    if (!confirmed) return;

    setGoals((prev) => prev.filter((goal) => goal.id !== goalId));

    // 수정 중인 목표를 삭제한 경우
    if (editingGoalId === goalId) {
      setEditingGoalId(null);
    }
  };

  // 6. 목표 수정
  const handleUpdateGoal = (formData) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === editingGoalId
          ? { ...goal, ...formData }
          : goal
      )
    );

    setEditingGoalId(null);
  };

  // 7. 현재 수정 중인 목표 조회
  const editingGoal = goals.find(
    (goal) => goal.id === editingGoalId
  );

  return (
    <section>
      <h1>목표 관리</h1>
      <p>나의 목표를 관리하는 페이지입니다.</p>

      <GoalForm
        key={editingGoalId ?? "new"}
        initialData={editingGoal ?? null}
        onSubmit={
          editingGoalId !== null ? handleUpdateGoal : handleAddGoal
        }
      />

      <h2>나의 목표</h2>

      <div>
        {goals.map((goal) => {
          const progress = calculateGoalProgress(
            goal,
            mockTodos,
            mockGoalContributions,
            mockTimeRecords
          );

          return (
            <GoalCard
              key={goal.id}
              goal={goal}
              progress={progress}
              onDelete={handleDeleteGoal}
              onEdit={setEditingGoalId}
            />
          );
        })}
      </div>
    </section>
  );
};

export default GoalPage;