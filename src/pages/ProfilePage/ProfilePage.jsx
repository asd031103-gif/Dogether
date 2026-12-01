import { useSocial } from "../../contexts/socialContext";
import styles from "../shared/GoalSocial.module.css";
import ProfileCard from "../SocialPage/components/ProfileCard";

export default function ProfilePage() {
  const { users, currentUserId } = useSocial();
  const user = users.find(({ id }) => id === currentUserId);

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>내 프로필</h1>
      <ProfileCard user={user} />
    </section>
  );
}
