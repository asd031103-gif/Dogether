import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useGoals } from "../../contexts/goalContext";
import GoalCard from "./components/GoalCard";
import GoalForm from "./components/GoalForm";
import styles from "../GoalSocial.module.css";

export default function GoalPage() {
  const { myGoals, addGoal, updateGoal, deleteGoal, getProgress, getPinType } = useGoals();
  const location = useLocation();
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
    <section className={styles.page}>
      <h1 className={styles.title}>목표 관리</h1>
      <div className={`${styles.columns} ${styles.goalColumns}`}>
        <GoalForm key={editingGoal?.id ?? location.key} initialData={editingGoal} onSubmit={handleSubmit} />
        <section className={styles.stack}>
          <h2 className={styles.heading}>나의 목표</h2>
          {myGoals.length === 0 && <p className={styles.empty}>아직 만든 목표가 없어요.</p>}
          {myGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} progress={getProgress(goal)}
              onDelete={handleDelete} onEdit={setEditingGoalId}
              onTogglePin={getPinType(goal)
                ? () => updateGoal(goal.id, { isShownOnHome: !goal.isShownOnHome })
                : undefined} />
          ))}
        </section>
      </div>
    </section>
  );
}
