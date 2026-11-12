
import { useEffect, useState } from "react";

import { mockUsers, mockFriendships } from "../../data/socialMockData";

import ProfileCard from "./components/ProfileCard";
import FriendList from "./components/FriendList";

const SocialPage = () => {
  const [currentUserId, setCurrentUserId] = useState(101);

  // 저장된 친구 관계 데이터 불러오기
  const [friendships, setFriendships] = useState(() => {
    const saved = localStorage.getItem("dogether-friendships");

    if (saved !== null) {
      try {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (error) {
        console.error("친구 관계 불러오기 실패:", error);
      }
    }

    return mockFriendships;
  });

  // 친구 관계 데이터 변경 시 저장
  useEffect(() => {
    localStorage.setItem(
      "dogether-friendships",
      JSON.stringify(friendships)
    );
  }, [friendships]);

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
    <section>
      <h1>소셜</h1>

      <div>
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

      <p>친구들과 목표를 공유하고 함께 달성해 보세요.</p>

      <h2>내 프로필</h2>
      <ProfileCard user={currentUser} />

      <FriendList
        users={mockUsers}
        friendships={friendships}
        currentUserId={currentUser.id}
        onRemove={handleRemoveFriend}
      />

      <h2>사용자 검색</h2>

      {mockUsers
        .filter((user) => user.id !== currentUser.id)
        .map((user) => (
          <div key={user.id}>
            <span>
              {user.displayName} (@{user.username})
            </span>

            <button
              type="button"
              onClick={() => handleSendRequest(user.id)}
            >
              친구 요청
            </button>
          </div>
        ))}

      <h2>받은 친구 요청</h2>

      {receivedRequests.length === 0 ? (
        <p>받은 친구 요청이 없습니다.</p>
      ) : (
        receivedRequests.map((request) => {
          const sender = mockUsers.find(
            (user) => user.id === request.requesterId
          );

          return (
            <div key={request.id}>
              <span>
                {sender?.displayName ?? "알 수 없는 사용자"}
              </span>

              <button
                type="button"
                onClick={() =>
                  handleRespondRequest(request.id, "accepted")
                }
              >
                수락
              </button>

              <button
                type="button"
                onClick={() =>
                  handleRespondRequest(request.id, "declined")
                }
              >
                거절
              </button>
            </div>
          );
        })
      )}
    </section>
  );
};

export default SocialPage;
