import { useSocial } from "../../contexts/socialContext";
import { mockUsers } from "../../data/socialMockData";
import styles from "../GoalSocial.module.css";
import ProfileCard from "../SocialPage/components/ProfileCard";

export default function ProfilePage() {
  const { currentUserId } = useSocial();
  const user = mockUsers.find(({ id }) => id === currentUserId);

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>내 프로필</h1>
      <ProfileCard user={user} />
    </section>
  );
}
