import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/common/ui/Button";
import { useSocial } from "../../contexts/socialContext";
import styles from "./SettingsPage.module.css";

export default function SettingsPage() {
  const { currentUserId, users, preferences, updatePreferences } = useSocial();
  const user = users.find(({ id }) => id === currentUserId);
  const [name, setName] = useState(user.displayName);
  const [saved, setSaved] = useState(false);

  function saveName(event) {
    event.preventDefault();
    const displayName = name.trim();
    if (!displayName) return;
    updatePreferences({ displayName });
    setName(displayName);
    setSaved(true);
  }

  return (
    <div className={styles.page}>
      <h1>설정</h1>
      <section className={styles.card} aria-labelledby="settings-profile">
        <h2 id="settings-profile">프로필</h2>
        <form className={styles.row} onSubmit={saveName}>
          <div className={styles.field}>
            <label htmlFor="settings-name">표시 이름</label>
            <input id="settings-name" value={name} maxLength={24} required
              onChange={(event) => { setName(event.target.value); setSaved(false); }} />
          </div>
          <Button type="submit" disabled={!name.trim() || name.trim() === user.displayName}>이름 저장</Button>
        </form>
        {saved && <p role="status">이름을 저장했어요</p>}
        <Link to="/profiles">내 프로필 보기</Link>
      </section>
      <section className={styles.card} aria-labelledby="settings-display">
        <h2 id="settings-display">화면</h2>
        <div className={styles.field}>
          <label htmlFor="settings-theme">테마</label>
          <select id="settings-theme" value={preferences.theme ?? "system"}
            onChange={(event) => updatePreferences({ theme: event.target.value })}>
            <option value="system">시스템 설정 따르기</option>
            <option value="light">라이트</option>
            <option value="dark">다크</option>
          </select>
        </div>
      </section>
      <section className={styles.card} aria-labelledby="settings-privacy">
        <h2 id="settings-privacy">공개 범위</h2>
        <div className={styles.field}>
          <label htmlFor="settings-visibility">새 목표 기본 공개 범위</label>
          <select id="settings-visibility" value={preferences.goalVisibility ?? "private"}
            onChange={(event) => updatePreferences({ goalVisibility: event.target.value })}>
            <option value="private">비공개</option>
            <option value="friends">친구 공개</option>
            <option value="public">전체 공개</option>
          </select>
        </div>
      </section>
    </div>
  );
}
