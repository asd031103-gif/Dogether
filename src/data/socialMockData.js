export const testUsers = [
  {
    id: 101,
    username: "user101",
    displayName: "유빈",
    profileImageUrl: null,
    bio: "매일 꾸준히 목표를 달성하고 싶어요.",
  },
  {
    id: 102,
    username: "user102",
    displayName: "태규",
    profileImageUrl: null,
    bio: "함께 공부하고 성장해요.",
  },
  {
    id: 103,
    username: "user103",
    displayName: "창호",
    profileImageUrl: null,
    bio: "새로운 목표에 도전하고 있어요.",
  },
];

const exampleNames = ["민서", "지훈", "서연", "도윤", "하은", "지우", "현우", "수빈", "예린", "정우"];

export const exampleUsers = exampleNames.map((displayName, index) => {
  const id = 104 + index;
  return { id, username: `user${id}`, displayName, profileImageUrl: null };
});

export const mockUsers = [...testUsers, ...exampleUsers];

export const mockFriendships = [
  {
    id: 1,
    requesterId: 101,
    addresseeId: 102,
    status: "accepted",
  },
];
