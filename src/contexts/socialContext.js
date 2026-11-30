import { createContext, useContext } from "react";

export const SocialContext = createContext(null);

export function useSocial() {
  const context = useContext(SocialContext);
  if (!context) throw new Error("useSocial은 SocialProvider 안에서만 쓸 수 있어요.");
  return context;
}
