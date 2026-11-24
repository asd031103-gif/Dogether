import { Link } from "react-router-dom";
import { getRemainingDays } from "../../../utils/date";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TogetherGoalCard.module.css";

// shortcut: 태규님 togetherProgress·useCurrentUser가 아직 없어서 명세 모양 그대로 임시 데이터 (Q5·Q10), 받으면 아래 세 개를 교체
const CURRENT_USER_ID = 101;
const myGoal = { id: 3, title: "한 달 책 12권 읽기", unit: "권", endDate: "2026-11-30" };
const togetherProgress = {
  togetherGroupId: 1,
  participants: [
    { userId: 101, goalId: 3, displayName: "유빈", currentAmount: 7, targetAmount: 12, progressRate: 58.3 },
    { userId: 102, goalId: 4, displayName: "창호", currentAmount: 9, targetAmount: 12, progressRate: 75 },
    { userId: 103, goalId: 5, displayName: "태규", currentAmount: 4, targetAmount: 12, progressRate: 33.3 },
  ],
};

function CrownIcon() {
  return (
    <svg className={styles.crown} viewBox="0 0 20 20" aria-label="1위">
      <path d="M3 7l4 3 3-5 3 5 4-3-1.5 8h-11z" fill="currentColor" />
    </svg>
  );
}

export default function TogetherGoalCard() {
  const participants = togetherProgress?.participants ?? [];
  const me = participants.find((person) => person.userId === CURRENT_USER_ID);

  // 참여 중인 그룹이 없거나, 그룹에 내가 없으면
  if (!me) {
    return (
      <section className={`${cardStyles.card} ${styles.together}`}>
        <h2 className={styles.label}>함께하는 목표</h2>
        <p className={styles.empty}>함께하는 목표가 아직 없어요.</p>
      </section>
    );
  }

  // 진행률 높은 순 (동점 기준은 협의 예정), 원본은 그대로 두고 복사본을 정렬
  const ranked = [...participants].sort((a, b) => b.progressRate - a.progressRate);
  const remainingDays = getRemainingDays(myGoal.endDate);
  const remainingAmount = me.targetAmount - me.currentAmount;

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
        {me.currentAmount} / {me.targetAmount}
        {myGoal.unit} · {remainingAmount}
        {myGoal.unit} 남음
      </p>

      {/* 참여자마다: 위 줄 이름·퍼센트, 아래 줄 막대 (나는 파랑, 나머지는 회색) */}
      <ul className={styles.list}>
        {ranked.map((person, index) => {
          const isMe = person.userId === CURRENT_USER_ID;
          const rate = Math.min(person.progressRate, 100);

          return (
            <li key={person.userId} className={styles.row}>
              <div className={styles.rowTop}>
                <span className={`${styles.name} ${isMe ? styles.meName : ""}`}>
                  {index === 0 && <CrownIcon />}
                  {isMe ? "나" : person.displayName}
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
        <Link to="/goals" className={styles.link}>목표 보기</Link>
      </div>
    </section>
  );
}
