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
    <section>
      <h2>친구 목록</h2>

      {friends.length === 0 ? (
        <p>아직 등록된 친구가 없습니다.</p>
      ) : (
        <ul>
          {friends.map((friend) => (
            <li key={friend.id}>
              {friend.displayName} (@{friend.username})

              <button
                type="button"
                onClick={() => onRemove(friend.id)}
              >
                친구 삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FriendList;