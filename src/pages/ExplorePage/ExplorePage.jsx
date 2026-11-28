import { useSocial } from "../../contexts/socialContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/common/ui/Button";
import { useGoals } from "../../contexts/goalContext";
import { formatDate } from "../../utils/date";
import styles from "../GoalSocial.module.css";

export default function ExplorePage() {
  const { users } = useSocial();
  const { discoverableGoals, joinGoal, canJoin } = useGoals();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const search = query.trim().toLowerCase();
  const matches = discoverableGoals.filter((goal) =>
    [goal.title, goal.description].some((value) => value?.toLowerCase().includes(search))
  );

  function handleJoin(goal) {
    joinGoal(goal.id);
    setMessage(`‘${goal.title}’에 참여했어요. 소셜에서 함께하는 목표를 확인할 수 있어요.`);
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>공개 목표 탐색</h1>
      <label className={`${styles.field} ${styles.search}`}>
        목표 검색
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div role="status" className={message ? styles.empty : undefined} hidden={!message}>{message}</div>
      {matches.length === 0 ? <p className={styles.empty}>검색 조건에 맞는 공개 목표가 없어요.</p> : (
        <div className={styles.cards}>
          {matches.map((goal) => (
            <article key={goal.id} className={styles.panel}>
              <div className={styles.header}>
                <h2 className={styles.heading}>{goal.title}</h2>
                <span className={styles.badge}>{goal.visibility === "public" ? "전체 공개" : "친구 공개"}</span>
              </div>
              {goal.description && <p>{goal.description}</p>}
              <p className={styles.meta}>{users.find((user) => user.id === goal.userId)?.displayName} · 목표량 {goal.targetAmount}{goal.unit}</p>
              <p className={styles.meta}>{goal.startDate} ~ {goal.endDate}</p>
              {canJoin(goal) ? (
                <div className={styles.actions}><Button onClick={() => handleJoin(goal)}>같이하기</Button></div>
              ) : goal.endDate < formatDate() ? <p className={styles.meta}>종료된 목표</p> : (
                <Link className={styles.link} to="/socials">함께하는 목표 보기</Link>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
