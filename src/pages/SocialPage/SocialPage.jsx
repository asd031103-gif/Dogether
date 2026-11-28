
import Button from "../../components/common/ui/Button";
import styles from "../GoalSocial.module.css";
import { mockUsers } from "../../data/socialMockData";
import { useSocial } from "../../contexts/socialContext";
import TogetherGroups from "./components/TogetherGroups";

import ProfileCard from "./components/ProfileCard";
import FriendList from "./components/FriendList";

const SocialPage = () => {
  const { currentUserId, setCurrentUserId, friendships, setFriendships } = useSocial();

  const currentUser = mockUsers.find(
    (user) => user.id === currentUserId
  );

  // 친구 요청 보내기
  const handleSendRequest = (userId) => {
    const existing = friendships.find(
      (friendship) =>
        (friendship.requesterId === currentUser.id &&
          friendship.addresseeId === userId) ||
        (friendship.requesterId === userId &&
          friendship.addresseeId === currentUser.id)
    );

    if (existing) {
      // 거절된 요청은 다시 보낼 수 있도록 처리
      if (existing.status === "declined") {
        setFriendships((prev) =>
          prev.map((friendship) =>
            friendship.id === existing.id
              ? {
                  ...friendship,
                  requesterId: currentUser.id,
                  addresseeId: userId,
                  status: "pending",
                }
              : friendship
          )
        );
        return;
      }

      alert("이미 친구이거나 처리 중인 요청이 있습니다.");
      return;
    }

    const newFriendship = {
      id: crypto.randomUUID(),
      requesterId: currentUser.id,
      addresseeId: userId,
      status: "pending",
    };

    setFriendships((prev) => [...prev, newFriendship]);
  };

  // 친구 요청 수락 및 거절
  const handleRespondRequest = (friendshipId, status) => {
    setFriendships((prev) =>
      prev.map((friendship) =>
        friendship.id === friendshipId
          ? { ...friendship, status }
          : friendship
      )
    );
  };

  // 친구 삭제
  const handleRemoveFriend = (friendId) => {
    const confirmed = window.confirm(
      "정말 친구를 삭제하시겠습니까?"
    );

    if (!confirmed) return;

    setFriendships((prev) =>
      prev.filter(
        (friendship) =>
          !(
            (friendship.requesterId === currentUser.id &&
              friendship.addresseeId === friendId) ||
            (friendship.requesterId === friendId &&
              friendship.addresseeId === currentUser.id)
          )
      )
    );
  };

  // 받은 친구 요청 조회
  const receivedRequests = friendships.filter(
    (friendship) =>
      friendship.addresseeId === currentUser.id &&
      friendship.status === "pending"
  );

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>소셜</h1>
        <div className={styles.field}>
            <label htmlFor="test-user">테스트 사용자: </label>

            <select
              id="test-user"
              value={currentUserId}
              onChange={(e) =>
                setCurrentUserId(Number(e.target.value))
              }
            >
              {mockUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.displayName}
                </option>
              ))}
            </select>
          </div>

      </header>

      <div className={styles.columns}>
        <div className={styles.stack}>
          <TogetherGroups />
          <section className={styles.panel}>
            <h2 className={styles.heading}>받은 친구 요청</h2>
            {receivedRequests.length === 0 ? (
              <p className={styles.empty}>받은 친구 요청이 없습니다.</p>
            ) : (
              <ul>
                {receivedRequests.map((request) => {
                  const sender = mockUsers.find((user) => user.id === request.requesterId);
                  return (
                    <li key={request.id} className={styles.row}>
                      <span>{sender?.displayName ?? "알 수 없는 사용자"}</span>
                      <div className={styles.actions}>
                        <Button onClick={() => handleRespondRequest(request.id, "accepted")}>수락</Button>
                        <Button variant="secondary" className={styles.danger} onClick={() => handleRespondRequest(request.id, "declined")}>거절</Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
        <div className={styles.stack}>
          <ProfileCard user={currentUser} />
          <FriendList users={mockUsers} friendships={friendships} currentUserId={currentUser.id}
            onRemove={handleRemoveFriend} />
          <section className={styles.panel}>
            <h2 className={styles.heading}>친구 추가</h2>

            <ul>
              {mockUsers.filter((user) => user.id !== currentUser.id).map((user) => (
                <li key={user.id} className={styles.row}>
                  <span>{user.displayName} (@{user.username})</span>
                  <Button variant="secondary" onClick={() => handleSendRequest(user.id)}>친구 요청</Button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
};

export default SocialPage;
