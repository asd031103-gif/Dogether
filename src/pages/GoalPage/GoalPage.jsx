import { useState } from "react";
import { useGoals } from "../../contexts/goalContext";
import GoalCard from "./components/GoalCard";
import GoalForm from "./components/GoalForm";

export default function GoalPage() {
  const { myGoals, addGoal, updateGoal, deleteGoal, getProgress } = useGoals();
  const [editingGoalId, setEditingGoalId] = useState(null);
  const editingGoal = myGoals.find((goal) => goal.id === editingGoalId);

  function handleDelete(id) {
    if (!window.confirm("정말 이 목표를 삭제하시겠습니까?")) return;
    deleteGoal(id);
    if (editingGoalId === id) setEditingGoalId(null);
  }

  function handleSubmit(formData) {
    if (editingGoal) {
      updateGoal(editingGoal.id, formData);
      setEditingGoalId(null);
    } else {
      addGoal(formData);
    }
  }

  return (
    <section>
      <h1>목표 관리</h1>
      <GoalForm key={editingGoal?.id ?? "new"} initialData={editingGoal} onSubmit={handleSubmit} />

      <h2>나의 목표</h2>
      {myGoals.length === 0 && <p>아직 만든 목표가 없어요.</p>}
      {myGoals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          progress={getProgress(goal)}
          onDelete={handleDelete}
          onEdit={setEditingGoalId}
        />
      ))}
    </section>
  );
}
