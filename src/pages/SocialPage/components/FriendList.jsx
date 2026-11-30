import Button from "../../../components/common/ui/Button";
import styles from "../../shared/GoalSocial.module.css";

const FriendList = ({
  users,
  friendships,
  currentUserId,
  onRemove,
}) => {
  const friends = friendships
    .filter(
      (friendship) =>
        friendship.status === "accepted" &&
        (friendship.requesterId === currentUserId ||
          friendship.addresseeId === currentUserId)
    )
    .map((friendship) => {
      const friendId =
        friendship.requesterId === currentUserId
          ? friendship.addresseeId
          : friendship.requesterId;

      return users.find((user) => user.id === friendId);
    })
    .filter(Boolean);

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>친구 목록</h2>

      {friends.length === 0 ? (
        <p className={styles.empty}>아직 등록된 친구가 없습니다.</p>
      ) : (
        <ul>
          {friends.map((friend) => (
            <li key={friend.id} className={styles.row}>
              {friend.displayName} (@{friend.username})

              <Button
                variant="secondary"
                className={styles.danger}
                onClick={() => onRemove(friend.id)}
              >
                친구 삭제
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FriendList;