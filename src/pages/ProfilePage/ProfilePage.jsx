import { useGoals } from "../../contexts/goalContext";
import { useSocial } from "../../contexts/socialContext";
import { mockUsers } from "../../data/socialMockData";
import { getGoalAchievements } from "../../utils/goalAchievements";
import ProfileCard from "../SocialPage/components/ProfileCard";

export default function ProfilePage() {
  const { myGoals, togetherGroups, getProgress } = useGoals();
  const { currentUserId } = useSocial();
  const { medals } = getGoalAchievements(myGoals, togetherGroups, getProgress);
  const user = mockUsers.find(({ id }) => id === currentUserId);

  return (
    <section>
      <h1>내 프로필</h1>
      <ProfileCard user={user} />
      <h2>메달</h2>
      <ul>
        {medals.map(({ id, title, earned }) => (
          <li key={id}>
            {earned && <span aria-hidden="true">🏅 </span>}
            {title} · {earned ? "획득" : "미획득"}
          </li>
        ))}
      </ul>
    </section>
  );
}
