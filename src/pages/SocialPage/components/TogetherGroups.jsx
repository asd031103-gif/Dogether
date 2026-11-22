import { useGoals } from "../../../contexts/goalContext";
import { useSocial } from "../../../contexts/socialContext";
import { mockUsers } from "../../../data/socialMockData";

export default function TogetherGroups() {
  const { togetherGroups, leaveGroup } = useGoals();
  const { currentUserId } = useSocial();

  return (
    <section>
      <h2>함께하는 목표</h2>
      {togetherGroups.length === 0 && <p>함께하는 목표가 아직 없어요.</p>}
      {togetherGroups.map(({ id, goal, participants }) => (
        <article key={id}>
          <h3>{goal.title}</h3>
          <ul>
            {participants.map((participant) => (
              <li key={participant.userId}>
                {participant.userId === currentUserId ? "나" :
                  mockUsers.find((user) => user.id === participant.userId)?.displayName ?? "사용자"}
                {" · "}{participant.progressRate.toFixed(1)}%
              </li>
            ))}
          </ul>
          {goal.userId !== currentUserId && (
            <button type="button" onClick={() => leaveGroup(id)}>그룹 나가기</button>
          )}
        </article>
      ))}
    </section>
  );
}
