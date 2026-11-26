import { Link } from "react-router-dom";
import { useGoals } from "../../../contexts/goalContext";
import { useSocial } from "../../../contexts/socialContext";
import { getRemainingDays } from "../../../utils/date";
import { canShowOnHome, compareHomeGoals, getHomePinType } from "../../../utils/homeGoal";
import cardStyles from "../../../components/common/ui/Card.module.css";
import styles from "./TogetherGoalCard.module.css";

export default function TogetherGoalCard() {
  const { currentUserId } = useSocial();
  const { togetherGroups, myGoals } = useGoals();
  const selection = togetherGroups.flatMap((group) => {
    const me = group.participants.find((person) => person.userId === currentUserId);
    const goal = myGoals.find((item) => item.id === me?.goalId);
    return goal && canShowOnHome(goal)
      && getRemainingDays(group.goal.endDate) >= 0 && getRemainingDays(goal.endDate) >= 0
      ? [{ goal, me, participants: group.participants }]
      : [];
  }).toSorted((a, b) => compareHomeGoals(
    { ...a.goal, isShownOnHome: getHomePinType(a.goal) === "together" && a.goal.isShownOnHome },
    { ...b.goal, isShownOnHome: getHomePinType(b.goal) === "together" && b.goal.isShownOnHome },
  ))[0];

  // 참여 중인 그룹이 없거나, 그룹에 내가 없으면
  if (!selection) {
    return (
      <section className={`${cardStyles.card} ${styles.together}`}>
        <h2 className={styles.label}>함께하는 목표</h2>
        <p className={styles.empty}>함께하는 목표가 아직 없어요.</p>
        <Link to="/explore" className={styles.link}>목표 탐색</Link>
      </section>
    );
  }

  // 진행률 높은 순 (동점 기준은 협의 예정), 원본은 그대로 두고 복사본을 정렬
  const { goal: myGoal, me, participants } = selection;
  const ranked = participants.toSorted((a, b) => b.progressRate - a.progressRate);
  const remainingDays = getRemainingDays(myGoal.endDate);
  const remainingAmount = Number(Math.max(0, me.targetAmount - me.currentAmount).toFixed(2));
  const myRank = ranked.indexOf(me) + 1;
  // 단상 순서: 2등 · 1등 · 3등 (가운데가 가장 높음). 3명이 안 되면 있는 사람만
  const podium = [ranked[1], ranked[0], ranked[2]]
    .map((person, i) => person && { person, rank: [2, 1, 3][i] })
    .filter(Boolean);

  return (
    <section className={`${cardStyles.card} ${styles.together}`}>
      <div className={styles.header}>
        <h2 className={styles.label}>함께하는 목표 · {participants.length}명</h2>
        <span className={styles.dday}>
          {remainingDays >= 0 ? `D-${remainingDays}` : "종료"}
        </span>
      </div>

      <p className={styles.goalTitle}>{myGoal.title}</p>
      <p className={styles.bigPercent}>
        {Math.round(me.progressRate)}
        <span className={styles.percentSign}>%</span>
      </p>
      <p className={styles.myAmount}>
        {Number(me.currentAmount.toFixed(2))} / {me.targetAmount}
        {myGoal.unit} · {remainingAmount}
        {myGoal.unit} 남음
      </p>

      {/* 단상: 상위 3명만 (그룹 인원이 늘어도 모양 그대로) — 위에 이름·퍼센트, 아래 순위 받침 */}
      <ol className={styles.podium} aria-label="순위">
        {podium.map(({ person, rank }) => {
          const isMe = person.userId === currentUserId;
          return (
            <li key={person.userId} className={`${styles.place} ${styles[`rank${rank}`]}`}>
              <span className={`${styles.name} ${isMe ? styles.meName : ""}`}>
                {isMe ? "나" : person.displayName}
              </span>
              <span className={styles.percent}>{Math.round(Math.min(person.progressRate, 100))}%</span>
              <span className={styles.block}>
                <span className={styles.srOnly}>{rank}위</span>
                <span aria-hidden="true">{rank}</span>
              </span>
            </li>
          );
        })}
      </ol>

      {/* 내가 3등 밖이면 내 순위를 따로 한 줄 */}
      {myRank > 3 && (
        <p className={styles.myRank}>
          내 순위 <strong>{myRank}위</strong> · {Math.round(Math.min(me.progressRate, 100))}%
        </p>
      )}

      <div className={styles.footer}>
        <Link to={`/goals/${myGoal.id}`} className={styles.link}>목표 상세</Link>
        <Link to="/socials" className={styles.link}>같이하기 보기</Link>
      </div>
    </section>
  );
}
