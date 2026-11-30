import { useTodos } from "../../../contexts/todoContext";
import { getWeekStatus } from "../../../utils/weekStatus";
import { formatDate } from "../../../utils/date";
import { FlameIcon } from "../../TodoPage/components/WeekPracticeStrip";
import styles from "./WeekStatusColumn.module.css";

const LABELS = {
  done: "다 끝낸 주",
  current: "이번 주 진행 중",
  missed: "못 끝낸 주",
  empty: "앞으로 올 주 또는 할 일 없던 주",
};
const SYMBOLS = { done: "✓", missed: "✕", empty: "" };

export default function WeekStatusColumn({ header, weeks }) {
  const { todos } = useTodos();

  const today = formatDate();
  const first = weeks[0];
  let last;
  for (let i = 0; i < weeks.length; i++) {
    if (weeks[i].weekStart <= today) last = weeks[i];
  }

  return (
    <div className={styles.column}>
      <div className={styles.head} style={{ top: header.top, height: header.height }}>
        주간
        <br />
        달성
      </div>

      {last && last !== first && (
        <span
          className={styles.band}
          style={{ top: `calc(${first.top}px + var(--week-mark-center))`, height: last.top - first.top }}
        />
      )}

      {weeks.map((week) => {
        const status = getWeekStatus(week.weekStart, todos);
        return (
          <div key={week.weekStart} className={styles.cell} style={{ top: week.top, height: week.height }}>
            <span className={styles.slot} aria-label={LABELS[status]} title={LABELS[status]}>
              {status === "current" ? (
                <FlameIcon className={styles.flame} />
              ) : (
                <span className={`${styles.mark} ${styles[status]}`}>{SYMBOLS[status]}</span>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
