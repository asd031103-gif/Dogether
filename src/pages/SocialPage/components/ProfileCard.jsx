import styles from "../../shared/GoalSocial.module.css";

const ProfileCard = ({ user }) => {
  return (
    <article className={styles.panel}>
      <h2 className={styles.heading}>{user.displayName}</h2>

      <p className={styles.meta}>@{user.username}</p>

      <p>{user.bio}</p>
    </article>
  );
};

export default ProfileCard;