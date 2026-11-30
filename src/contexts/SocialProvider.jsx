import { useEffect, useState } from "react";
import { SocialContext } from "./socialContext";
import { mockUsers, testUsers, mockFriendships } from "../data/socialMockData";

const FRIENDSHIPS_KEY = "dogether-friendships";
const USER_KEY = "dogether-demo-user";
const PREFERENCES_KEY = "dogether-user-preferences";

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY));
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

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

  const [preferencesByUser, setPreferencesByUser] = useState(loadPreferences);
  const preferences = preferencesByUser[currentUserId] ?? {};
  const users = mockUsers.map((user) => ({
    ...user,
    displayName: preferencesByUser[user.id]?.displayName ?? user.displayName,
  }));
  const theme = preferences.theme ?? "system";

  function updatePreferences(changes) {
    setPreferencesByUser((previous) => ({
      ...previous,
      [currentUserId]: { ...previous[currentUserId], ...changes },
    }));
  }

  useEffect(() => {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferencesByUser));
  }, [preferencesByUser]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(FRIENDSHIPS_KEY, JSON.stringify(friendships));
  }, [friendships]);

  useEffect(() => {
    sessionStorage.setItem(USER_KEY, String(currentUserId));
  }, [currentUserId]);

  return (
    <SocialContext.Provider value={{ currentUserId, setCurrentUserId, friendships, setFriendships, users, selectableUsers: users.filter((user) => testUsers.some(({ id }) => id === user.id)), preferences, updatePreferences }}>
      {children}
    </SocialContext.Provider>
  );
}
