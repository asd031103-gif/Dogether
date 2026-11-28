import { useEffect, useState } from "react";
import { SocialContext } from "./socialContext";
import { testUsers, mockFriendships } from "../data/socialMockData";

const FRIENDSHIPS_KEY = "dogether-friendships";
const USER_KEY = "dogether-demo-user";

function loadFriendships() {
  try {
    const stored = JSON.parse(localStorage.getItem(FRIENDSHIPS_KEY));
    if (Array.isArray(stored)) return stored;
  } catch {
    // 기존 예시 친구 관계로 복구한다.
  }
  return mockFriendships;
}

function loadUserId() {
  const saved = Number(sessionStorage.getItem(USER_KEY));
  return testUsers.some((user) => user.id === saved) ? saved : testUsers[0].id;
}

export default function SocialProvider({ children }) {
  const [currentUserId, setCurrentUserId] = useState(loadUserId);
  const [friendships, setFriendships] = useState(loadFriendships);

  useEffect(() => {
    localStorage.setItem(FRIENDSHIPS_KEY, JSON.stringify(friendships));
  }, [friendships]);

  useEffect(() => {
    sessionStorage.setItem(USER_KEY, String(currentUserId));
  }, [currentUserId]);

  return (
    <SocialContext.Provider value={{ currentUserId, setCurrentUserId, friendships, setFriendships }}>
      {children}
    </SocialContext.Provider>
  );
}
