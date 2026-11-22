const GoalCard = ({ goal, progress, onDelete, onEdit }) => {
  return (
    <article>
      <h2>{goal.title}</h2>
      <p>{goal.description}</p>

      <p>목표: {goal.targetAmount}{goal.unit}</p>
      <p>기간: {goal.startDate} ~ {goal.endDate}</p>

      <div>
        <p>
          진행도: {Number(progress.currentAmount.toFixed(2))} / {progress.targetAmount}
          {goal.unit} ({progress.progressRate.toFixed(1)}%)
        </p>
        <progress value={progress.progressRate} max="100" />
      </div>

      <button type="button" onClick={() => onEdit(goal.id)}>수정</button>

      <button type="button" onClick={() => onDelete(goal.id)}>
        삭제
      </button>
    </article>
  );
};

export default GoalCard;