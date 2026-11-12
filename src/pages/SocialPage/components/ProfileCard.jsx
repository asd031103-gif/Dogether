const ProfileCard = ({ user }) => {
  return (
    <article>
      <h2>{user.displayName}</h2>

      <p>@{user.username}</p>

      <p>{user.bio}</p>
    </article>
  );
};

export default ProfileCard;