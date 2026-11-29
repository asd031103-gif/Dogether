import { Fragment, useState } from "react";
import modalStyles from "../../../components/common/ui/Modal.module.css";
import { formatMonthDay } from "../../../utils/date";
import { STAGES } from "../utils/grade";
import { goalMedalSeries } from "../utils/goalMedals";
import Medal from "./Medal";
import styles from "./MedalCollectionModal.module.css";

// 2026-11-26 보상 시스템: 메달 모음 창 (공통 Modal은 폭 480px 고정이라 같은 모양으로 넓힌 창)

const GROUP_ICONS = {
  todo: <path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1.5 1 3 0 3-4z" />,
  timer: <><circle cx="12" cy="14" r="7" /><path d="M12 14V10.5M10 3h4M12 3v4" /></>,
  goal: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.8" fill="currentColor" /></>,
};

function hideNumbers(text) {
  return text.replace(/\d+/g, "???");
}

function countText(medals) {
  return `${medals.filter((medal) => medal.earnedAt).length} / ${medals.length}`;
}

function MedalCard({ medal }) {
  const isEarned = medal.earnedAt !== null;
  let name = medal.name;
  let sub = isEarned ? formatMonthDay(medal.earnedAt.slice(0, 10), false) : hideNumbers(medal.description);
  let stateClass = isEarned ? styles.earnedCard : styles.lockedCard;
  if (medal.isHidden) {
    name = isEarned ? medal.name : "???";
    sub = isEarned ? medal.description : "숨겨진 메달";
    stateClass = isEarned ? styles.hiddenCard : styles.secretCard;
  } else if (!isEarned) {
    name = hideNumbers(medal.name);
  }

  return (
    <div className={`${styles.card} ${stateClass}`}>
      <Medal group={medal.group} earnedAt={medal.earnedAt} isHidden={medal.isHidden} badgeText={medal.badgeText} />
      <span className={`${styles.name} ${isEarned ? "" : styles.dim}`}>{name}</span>
      <span className={styles.sub}>{sub}</span>
      {medal.isHidden && isEarned && <span className={styles.hiddenPill}>히든</span>}
    </div>
  );
}

function StageLadder({ grade }) {
  return (
    <div className={styles.ladder}>
      {STAGES.map((stage, i) => {
        const isPassed = i <= grade.stageIndex;
        let item = <span className={styles.stageDot} aria-label="남은 시기" />;
        if (i < grade.stageIndex) {
          item = <span className={styles.stageDone}>{stage.name} ✓</span>;
        } else if (i === grade.stageIndex) {
          item = (
            <span className={styles.stageNow}>
              <span className={styles.stageNowName}>{stage.name}</span>
              {stage.grades.map((name, j) => {
                let stepClass = styles.step;
                if (j < grade.gradeIndex) stepClass += " " + styles.stepDone;
                if (j === grade.gradeIndex) stepClass += " " + styles.stepNow;
                return (
                  <span key={name} className={stepClass} aria-current={j === grade.gradeIndex ? "step" : undefined}>
                    {name}
                  </span>
                );
              })}
            </span>
          );
        } else if (i === grade.stageIndex + 1) {
          item = (
            <span className={styles.stageLocked}>
              <svg className={styles.lock} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              ???
              <span className={styles.srOnly}>다음 시기는 아직 비공개</span>
            </span>
          );
        }

        return (
          <Fragment key={stage.name}>
            {i > 0 && <span className={isPassed ? `${styles.line} ${styles.linePassed}` : styles.line} aria-hidden="true" />}
            {item}
          </Fragment>
        );
      })}
    </div>
  );
}

function GradeSection({ grade }) {
  const currentStage = STAGES[grade.stageIndex];
  const isLastStage = grade.stageIndex === STAGES.length - 1;

  return (
    <section className={styles.grade} aria-label="내 등급">
      <div className={styles.gradeHead}>
        <span className={styles.gradeName}>
          {grade.stageName} · {grade.gradeName}{" "}
          <span className={styles.gradeNext}>{grade.nextText}{grade.isMax || grade.isDailyFull ? "" : " 남음"}</span>
        </span>
        <span className={styles.gradeCount}>
          {STAGES.length * 5}단계 중 {grade.level}번째
        </span>
      </div>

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

      <StageLadder grade={grade} />

      <p className={styles.gradeHelp}>
        할 일 1개를 끝낼 때마다 쌓여요 (하루 최대 10개)
        {!isLastStage && ` · ${currentStage.name} 마지막 단계까지 오르면 다음 시기가 공개돼요`}
      </p>
    </section>
  );
}

export default function MedalCollectionModal({ reward, onClose }) {
  const { grade, groups } = reward;
  const [seriesName, setSeriesName] = useState(goalMedalSeries[0].name);

  return (
    <div className={modalStyles.overlay} onClick={onClose}>
      <div
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="등급과 메달"
      >
        <div className={styles.closeRow}>
          <button type="button" onClick={onClose} className={modalStyles.closeButton} aria-label="닫기">
            X
          </button>
        </div>
        <div className={modalStyles.content}>
          <GradeSection grade={grade} />

          {groups.map((group) => {
            const basicMedals = group.medals.filter((medal) => !medal.isHidden);
            const hiddenMedal = group.medals.filter((medal) => medal.isHidden)[0];
            const sorted = basicMedals.toSorted((a, b) => Number(Boolean(b.earnedAt)) - Number(Boolean(a.earnedAt)));
            const isGoalGroup = group.key === "goal";
            const series = goalMedalSeries.find(({ name }) => name === seriesName);
            const shown = isGoalGroup
              ? series.ids.map((id) => basicMedals.find((medal) => medal.id === id)).filter(Boolean)
              : sorted.slice(0, 3);

            return (
              <section key={group.key} className={styles.group} aria-labelledby={`medal-group-${group.key}`}>
                <h3 id={`medal-group-${group.key}`} className={styles.groupTitle}>
                  <span className={`${styles.groupIcon} ${styles[group.key]}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {GROUP_ICONS[group.key]}
                    </svg>
                  </span>
                  {group.title}
                </h3>

                {isGoalGroup && (
                  <label className={styles.seriesPicker}>
                    목표 메달 계열
                    <select value={seriesName} onChange={(event) => setSeriesName(event.target.value)}>
                      {goalMedalSeries.map(({ name }) => <option key={name}>{name}</option>)}
                    </select>
                  </label>
                )}

                <div className={styles.grid}>
                  <p className={styles.basicLabel}>기본 메달 <span>{countText(basicMedals)}</span></p>
                  <span className={styles.divider} aria-hidden="true" />
                  {hiddenMedal && (
                    <p className={styles.hiddenLabel}>히든 메달 <span>{countText([hiddenMedal])}</span></p>
                  )}

                  {shown.map((medal) => <MedalCard key={medal.id} medal={medal} />)}
                  {hiddenMedal && (
                    <div className={styles.hiddenCell}>
                      <MedalCard medal={hiddenMedal} />
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
