import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useGoals } from "../../contexts/goalContext";
import { useTodos } from "../../contexts/todoContext";
import { formatDate } from "../../utils/date";
import Button from "../../components/common/ui/Button";
import GoalCard from "./components/GoalCard";
import styles from "../GoalSocial.module.css";

function GoalRecordForm({ goal, today }) {
  const { addTodo } = useTodos();
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const canRecord = today >= goal.startDate && today <= goal.endDate;

  function handleSubmit(event) {
    event.preventDefault();
    const contribution = Number(amount);
    if (!canRecord || !Number.isFinite(contribution) || contribution <= 0) return;
    addTodo({
      title: `${goal.title} · ${contribution}${goal.unit}`,
      dueDate: today,
      goalId: goal.id,
      goalAmount: contribution,
      isCompleted: true,
    });
    setAmount("");
    setMessage(`${contribution}${goal.unit}을 기록했어요.`);
  }

  return (
    <form className={styles.panel} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>오늘 기록</h2>
      {canRecord ? (
        <>
          <label className={styles.field}>
            오늘 달성한 수량 ({goal.unit})
            <input type="number" min="0.01" step="any" required value={amount}
              onChange={(event) => setAmount(event.target.value)} />
          </label>
          <div className={styles.actions}><Button type="submit">기록하기</Button></div>
          <p role="status">{message}</p>
        </>
      ) : <p className={styles.meta}>목표 기간 안에만 기록할 수 있어요.</p>}
    </form>
  );
}

export default function GoalDetailPage() {
  const { goalId } = useParams();
  const { myGoals, getProgress } = useGoals();
  const goal = myGoals.find((item) => String(item.id) === goalId);

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>목표 상세</h1>
      <Link to="/goals" className={styles.link}>목표 목록으로</Link>
      {goal ? (
        <>
          <GoalCard goal={goal} progress={getProgress(goal)} />
          {goal.type === "quantity" ? (
            <GoalRecordForm key={goal.id} goal={goal} today={formatDate()} />
          ) : (
            <section className={styles.panel}>
              <p>시간형 목표는 연결된 할 일을 타이머로 측정하면 진행도에 반영돼요.</p>
              <Link to="/timer" className={styles.link}>타이머 열기</Link>
            </section>
          )}
        </>
      ) : <p className={styles.empty}>내 목표에서 해당 목표를 찾을 수 없어요.</p>}
    </section>
  );
}
