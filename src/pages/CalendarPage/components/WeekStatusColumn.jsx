import { useTodos } from "../../../contexts/todoContext";
import { getWeekStatus } from "../../../utils/weekStatus";
import { formatDate } from "../../../utils/date";
import { FlameIcon } from "../../TodoPage/components/WeekPracticeStrip"; // 홈 실천일 띠와 같은 불꽃
import styles from "./WeekStatusColumn.module.css";

// 판정 글자 → 읽어 주는 말 / 동그라미 안 기호 (current는 불꽃 그림, empty는 빈 동그라미)
const LABELS = {
  done: "다 끝낸 주",
  current: "이번 주 진행 중",
  missed: "못 끝낸 주",
  empty: "앞으로 올 주 또는 할 일 없던 주",
};
const SYMBOLS = { done: "✓", missed: "✕", empty: "" };

// 월 달력 오른쪽 "주간 달성" 열 (명세 WeekStatusColumn, 월 보기에서만) — 홈 주간 실천일 띠를 세로로 세운 모양
// header: 요일 머리 줄 { top, height } / weeks: 달력 주 줄마다 { weekStart, top, height } — CalendarPage가 재서 넘김
export default function WeekStatusColumn({ header, weeks }) {
  const { todos } = useTodos(); // 할 일을 체크하면 다시 그려져서 🔥 → ✓ 바로 바뀜

  // 띠는 이번 주(불꽃)까지만: 시작일이 오늘 이전인 주 중 마지막 (앞으로 올 주로는 안 이어짐)
  const today = formatDate();
  const first = weeks[0];
  const last = weeks.findLast((week) => week.weekStart <= today); // 다음 달처럼 전부 미래면 undefined

  return (
    <div className={styles.column}>
      {/* 제목: "주간 달성" (할 일 기준이라 목표 패널의 "주간 목표"와 헷갈리지 않게) */}
      <div className={styles.head} style={{ top: header.top, height: header.height }}>
        주간
        <br />
        달성
      </div>

      {/* 세로 띠: 첫 주 ~ 이번 주(불꽃) 가운데까지, 홈 띠와 같은 굵기·색 (D21) */}
      {last && last !== first && (
        <span
          className={styles.band}
          style={{ top: `calc(${first.top}px + var(--week-mark-center))`, height: last.top - first.top }}
        />
      )}

      {weeks.map((week) => {
        const status = getWeekStatus(week.weekStart, todos); // "done" | "current" | "missed" | "empty"
        return (
          // 위치·높이는 달력 줄을 잰 값이라 토큰이 아니라 style로
          <div key={week.weekStart} className={styles.cell} style={{ top: week.top, height: week.height }}>
            {/* slot: 모든 기호가 같은 자리(가운데)에 오게 하는 틀 */}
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
