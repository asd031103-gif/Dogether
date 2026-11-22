import { useGoals } from "../../../contexts/goalContext";
import { useSocial } from "../../../contexts/socialContext";
import { mockUsers } from "../../../data/socialMockData";
import { getGoalAchievements } from "../../../utils/goalAchievements";

export default function SocialNotifications() {
  const { myGoals, togetherGroups, getProgress } = useGoals();
  const { currentUserId, friendships } = useSocial();
  const { completedGoals, completedGroups } = getGoalAchievements(myGoals, togetherGroups, getProgress);

  const incoming = friendships.filter(({ addresseeId, status }) =>
    addresseeId === currentUserId && status === "pending"
  );
  const messages = [
    ...incoming.map(({ id, requesterId }) => ({
      id: `friend-${id}`,
      text: `${mockUsers.find(({ id }) => id === requesterId)?.displayName ?? "사용자"}님이 친구 요청을 보냈어요.`,
    })),
    ...completedGoals.map(({ id, title }) => ({
      id: `goal-${id}`, text: `‘${title}’ 목표를 달성했어요.`,
    })),
    ...completedGroups.map(({ id, goal }) => ({
      id: `group-complete-${id}`, text: `‘${goal.title}’의 모든 참여자가 목표를 달성했어요.`,
    })),
    ...togetherGroups.map(({ id, goal, participants }) => ({
      id: `group-${id}`, text: `‘${goal.title}’ 목표를 ${participants.length}명이 함께하고 있어요.`,
    })),
  ];

  return (
    <section>
      <h2>알림</h2>
      <div aria-live="polite">
        {messages.length === 0 ? <p>새로 표시할 알림이 없어요.</p> : (
          <ul>{messages.map(({ id, text }) => <li key={id}>{text}</li>)}</ul>
        )}
      </div>
    </section>
  );
}
