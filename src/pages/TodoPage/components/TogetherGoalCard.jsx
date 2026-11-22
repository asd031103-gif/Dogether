import { Link } from "react-router-dom";
import { useGoals } from "../../../contexts/goalContext";
import { useSocial } from "../../../contexts/socialContext";
import { mockUsers } from "../../../data/socialMockData";
import { getRemainingDays } from "../../../utils/date";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TogetherGoalCard.module.css";

function CrownIcon() {
  return (
    <svg className={styles.crown} viewBox="0 0 20 20" aria-label="1위">
      <path d="M3 7l4 3 3-5 3 5 4-3-1.5 8h-11z" fill="currentColor" />
    </svg>
  );
}

export default function TogetherGoalCard() {
  const { currentUserId } = useSocial();
  const { togetherGroups, myGoals } = useGoals();
  const group = togetherGroups.find(({ goal }) => getRemainingDays(goal.endDate) >= 0);
  const participants = group?.participants ?? [];
  const me = participants.find((person) => person.userId === currentUserId);
  const myGoal = myGoals.find((goal) => goal.id === me?.goalId);

  // 참여 중인 그룹이 없거나, 그룹에 내가 없으면
  if (!myGoal) {
    return (
      <section className={`${cardStyles.card} ${styles.together}`}>
        <h2 className={styles.label}>함께하는 목표</h2>
        <p className={styles.empty}>함께하는 목표가 아직 없어요.</p>
        <Link to="/explore" className={styles.link}>목표 탐색</Link>
      </section>
    );
  }

  // 진행률 높은 순 (동점 기준은 협의 예정), 원본은 그대로 두고 복사본을 정렬
  const ranked = [...participants].sort((a, b) => b.progressRate - a.progressRate);
  const remainingDays = getRemainingDays(myGoal.endDate);
  const remainingAmount = Number(Math.max(me.targetAmount - me.currentAmount, 0).toFixed(2));

  return (
    <section className={`${cardStyles.card} ${styles.together}`}>
      <div className={styles.header}>
        <h2 className={styles.label}>함께하는 목표 · {participants.length}명</h2>
        <span className={styles.dday}>
          {remainingDays >= 0 ? `D-${remainingDays}` : "종료"}
        </span>
      </div>

      <p className={styles.goalTitle}>{myGoal.title}</p>
      <p className={styles.bigPercent}>{Math.round(me.progressRate)}%</p>
      <p className={styles.myAmount}>
        {Number(me.currentAmount.toFixed(2))} / {me.targetAmount}
        {myGoal.unit} · {remainingAmount}
        {myGoal.unit} 남음
      </p>

      {/* 참여자마다: 위 줄 이름·퍼센트, 아래 줄 막대 (나는 파랑, 나머지는 회색) */}
      <ul className={styles.list}>
        {ranked.map((person, index) => {
          const isMe = person.userId === currentUserId;
          const rate = Math.min(person.progressRate, 100);

          return (
            <li key={person.userId} className={styles.row}>
              <div className={styles.rowTop}>
                <span className={`${styles.name} ${isMe ? styles.meName : ""}`}>
                  {index === 0 && <CrownIcon />}
                  {isMe ? "나" : mockUsers.find((user) => user.id === person.userId)?.displayName ?? "사용자"}
                </span>
                <span className={styles.percent}>{Math.round(rate)}%</span>
              </div>
              <div className={styles.bar}>
                <div
                  className={`${styles.fill} ${isMe ? styles.meFill : ""}`}
                  style={{ width: `${rate}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <div className={styles.footer}>
        <Link to="/socials" className={styles.link}>같이하기 보기</Link>
      </div>
    </section>
  );
}
