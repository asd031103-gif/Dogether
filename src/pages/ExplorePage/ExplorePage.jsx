import { useState } from "react";
import { Link } from "react-router-dom";
import { useGoals } from "../../contexts/goalContext";
import { mockUsers } from "../../data/socialMockData";
import { formatDate } from "../../utils/date";
import cardStyles from "../../components/common/ui/Card.module.css";

export default function ExplorePage() {
  const { discoverableGoals, joinGoal, canJoin } = useGoals();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const search = query.trim().toLowerCase();
  const matches = discoverableGoals.filter((goal) =>
    [goal.title, goal.description].some((value) => value?.toLowerCase().includes(search))
  );

  return (
    <section>
      <h1>공개 목표 탐색</h1>
      <label>
        목표 검색
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p role="status">{message}</p>
      {matches.length === 0 && <p>검색 조건에 맞는 공개 목표가 없어요.</p>}
      {matches.map((goal) => (
        <article key={goal.id} className={cardStyles.card}>
          <h2>{goal.title}</h2>
          <p>{goal.description}</p>
          <p>{mockUsers.find((user) => user.id === goal.userId)?.displayName} · {goal.visibility === "public" ? "전체 공개" : "친구 공개"}</p>
          <p>목표량 {goal.targetAmount}{goal.unit} · {goal.startDate} ~ {goal.endDate}</p>
          {canJoin(goal) ? (
            <button type="button" onClick={() => {
              joinGoal(goal.id);
              setMessage(`‘${goal.title}’에 참여했어요. 소셜에서 함께하는 목표를 확인할 수 있어요.`);
            }}>같이하기</button>
          ) : goal.endDate < formatDate() ? <p>종료된 목표</p> : (
            <Link to="/socials">함께하는 목표 보기</Link>
          )}
        </article>
      ))}
    </section>
  );
}
