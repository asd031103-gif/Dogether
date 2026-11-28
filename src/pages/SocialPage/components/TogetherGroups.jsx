import Button from "../../../components/common/ui/Button";
import { useGoals } from "../../../contexts/goalContext";
import { useSocial } from "../../../contexts/socialContext";
import { mockUsers } from "../../../data/socialMockData";
import styles from "../../GoalSocial.module.css";

export default function TogetherGroups() {
  const { togetherGroups, leaveGroup } = useGoals();
  const { currentUserId } = useSocial();

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>함께하는 목표</h2>
      {togetherGroups.length === 0 && <p className={styles.empty}>함께하는 목표가 아직 없어요.</p>}
      {togetherGroups.map(({ id, goal, participants }) => (
        <article key={id} className={styles.stack}>
          <h3>{goal.title}</h3>
          <ul>
            {participants.map((participant) => {
              const name = participant.userId === currentUserId ? "나" :
                mockUsers.find((user) => user.id === participant.userId)?.displayName ?? "사용자";
              return (
                <li key={participant.userId} className={styles.row}>
                  <span>{name} · {participant.progressRate.toFixed(1)}%</span>
                  <progress className={styles.progress} aria-label={`${name}의 진행도`}
                    value={participant.progressRate} max="100" />
                </li>
              );
            })}
          </ul>
          {goal.userId !== currentUserId && (
            <div className={styles.actions}>
              <Button variant="secondary" className={styles.danger} onClick={() => leaveGroup(id)}>그룹 나가기</Button>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
