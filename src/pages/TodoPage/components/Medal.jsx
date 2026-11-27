import styles from "./Medal.module.css";

// 2026-11-26 보상 시스템: 메달 그림 (색은 index.css 토큰만 — 팀 규칙)

function makeScallop() {
  const points = [];
  for (let i = 0; i < 360; i++) {
    const angle = (i / 360) * Math.PI * 2;
    const radius = 45.5 + 1.7 * Math.cos(18 * angle);
    const x = (50 + radius * Math.cos(angle)).toFixed(2);
    const y = (50 + radius * Math.sin(angle)).toFixed(2);
    points.push(`${x},${y}`);
  }
  return `M${points.join("L")}Z`;
}

const SCALLOP = makeScallop();

function circle(cx, cy, r) {
  return `M${cx - r},${cy}a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 ${-r * 2},0Z`;
}

const ICONS = {
  todo:
    "M50,23C58,33 66,41 66,54C66,65 58,72 50,72C42,72 34,65 34,54C34,41 42,33 50,23Z" +
    "M50,48C53.5,53 57,56.5 57,61.5C57,66 54,69 50,69C46,69 43,66 43,61.5C43,56.5 46.5,53 50,48Z",
  timer:
    circle(50, 51, 19) +
    circle(50, 51, 14) +
    "M45,25h10a2,2 0 0 1 2,2v3h-14v-3a2,2 0 0 1 2,-2Z" +
    "M48,30h4v3h-4Z" +
    "M48.2,41h3.6v11h-3.6Z",
  goal: circle(50, 48, 20) + circle(50, 48, 13.5) + circle(50, 48, 7),
  calendar:
    "M35,30h30a5,5 0 0 1 5,5v30a5,5 0 0 1 -5,5h-30a5,5 0 0 1 -5,-5v-30a5,5 0 0 1 5,-5Z" +
    "M35,42h30v23h-30Z" +
    "M39,23h4v7h-4Z" +
    "M57,23h4v7h-4Z",
};

export default function Medal({ group, earnedAt, isHidden, badgeText, size = "lg" }) {
  const isEarned = earnedAt !== null;
  const isSecret = isHidden && !isEarned;
  const isSpecial = isHidden && isEarned;

  let colorClass = styles.locked;
  if (isSpecial) colorClass = styles.hidden;
  else if (isEarned) colorClass = styles[group];
  else if (isSecret) colorClass = styles.secret;

  const icon = isSpecial ? ICONS.calendar : ICONS[group];
  const mark = "27"; // 히든 달력 숫자는 27로 고정 (설명 예시 "12월 27일"과 맞춤, 2026-11-27)
  const tag = isEarned ? badgeText : "???";
  const tagWidth = 12 + tag.length * 7;

  return (
    <span className={`${styles.medal} ${styles[size]} ${colorClass} ${isEarned ? styles.earned : ""}`} aria-hidden="true">
      <svg viewBox={isHidden ? "0 0 100 116" : "0 0 100 100"}>
        {isHidden && (
          <>
            <path className={styles.tail} d="M41,66H59V115L50,109L41,115Z" />
            <path className={styles.tailLight} d="M31,62L45,68L37,110L30,104L22,107Z" />
            <path className={styles.tailLight} d="M69,62L55,68L63,110L70,104L78,107Z" />
          </>
        )}
        <path className={styles.plate} d={SCALLOP} />
        <circle className={styles.inner} cx="50" cy="50" r="37" />
        {isSpecial && (
          <circle className={styles.ring} cx="50" cy="50" r="33.5" strokeWidth="1.2" strokeDasharray="2.5 2.5" strokeOpacity="0.45" />
        )}

        {isSecret && (
          <text className={styles.question} x="50" y="51" fontSize="34" textAnchor="middle" dominantBaseline="central">?</text>
        )}

        {!isSecret && <path className={styles.icon} d={icon} fillRule="evenodd" />}
        {isSpecial && (
          <text className={styles.mark} x="50" y="54.5" fontSize="17" textAnchor="middle" dominantBaseline="central">{mark}</text>
        )}
        {!isSecret && tag !== "" && (
          <>
            <rect className={styles.tagBox} x={50 - tagWidth / 2} y="74" width={tagWidth} height="16" rx="8" />
            <text className={styles.tagText} x="50" y="82.5" fontSize="11" textAnchor="middle" dominantBaseline="central">{tag}</text>
          </>
        )}
      </svg>
    </span>
  );
}
