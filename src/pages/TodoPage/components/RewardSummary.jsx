import { useState } from "react";
import Button from "../../../components/common/ui/Button";
import useReward from "../hooks/useReward";
import Medal from "./Medal";
import MedalCollectionModal from "./MedalCollectionModal";
import styles from "./RewardSummary.module.css";

// 2026-11-26 보상 시스템: 홈 인사말 오른쪽 등급 + 최근 메달 (시안 A안)
export default function RewardSummary() {
  const reward = useReward();
  const { grade, recentMedals } = reward;
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);

  return (
    <div className={styles.summary}>
      <div className={styles.gradeRow}>
        <span className={styles.gradeName}>
          {grade.stageName} · {grade.gradeName}
        </span>
        <div
          className={styles.bar}
          role="progressbar"
          aria-label="다음 등급까지"
          aria-valuenow={grade.progressPercent}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div className={styles.fill} style={{ width: `${grade.progressPercent}%` }} />
        </div>
        <span className={styles.next}>{grade.nextText}</span>
      </div>

      <div className={styles.medalRow}>
        {recentMedals.length === 0 ? (
          <span className={styles.empty}>첫 메달을 모아 보세요</span>
        ) : (
          <ul className={styles.medals} aria-label="최근 받은 메달">
            {recentMedals.map((medal) => (
              <li key={medal.id} title={medal.name}>
                <Medal group={medal.group} earnedAt={medal.earnedAt} isHidden={medal.isHidden} badgeText={medal.badgeText} size="sm" />
                <span className={styles.srOnly}>{medal.name}</span>
              </li>
            ))}
          </ul>
        )}
        <Button variant="text" onClick={() => setIsCollectionOpen(true)}>
          메달 모음 →
        </Button>
      </div>

      {isCollectionOpen && (
        <MedalCollectionModal reward={reward} onClose={() => setIsCollectionOpen(false)} />
      )}
    </div>
  );
}
