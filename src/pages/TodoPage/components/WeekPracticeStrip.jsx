import { Link } from "react-router-dom";
import styles from "./WeekPracticeStrip.module.css";

// 오늘 날짜 뒤에 까는 불꽃 (한 겹, 그라데이션 파랑 → 하늘)
// viewBox를 4만큼 내려 잡아 그림이 위로 올라간다 (불꽃 몸통 = 숫자 위치)
export function FlameIcon({ className = styles.flame }) { // 캘린더 주간 열도 같이 씀
  return (
    <svg className={className} viewBox="0 4 36 36" aria-hidden="true">
      <defs>
        <linearGradient id="todayFlameGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-primary)" />
          <stop offset="100%" stopColor="var(--color-primary-soft)" />
        </linearGradient>
      </defs>
      <path
        d="M18 1c1.5 5 7.5 8.5 9.5 14.5A11 11 0 1 1 7.3 20c0-4 2.2-6.6 4.2-8.2.2 2.6 1.4 4.3 3 5C14 11 15.6 5.5 18 1z"
        fill="url(#todayFlameGradient)"
      />
    </svg>
  );
}

export default function WeekPracticeStrip({
  monthLabel,
  weekDays,
  currentStreakDays,
}) {
  const practicedCount = weekDays.filter((day) => day.isPracticed).length;

  return (
    <section className={styles.strip}>
      {/* ▾는 누를 수 있는 것처럼 보이는데 아무 동작이 없어서 뺌 — 이번 달 글자만 */}
      <strong className={styles.monthLabel}>{monthLabel}월</strong>

      <ol className={styles.weekDays}>
        {weekDays.map((day, i) => {
          // 앞뒤 날도 접속했으면 띠를 칸 끝까지 이어 붙인다
          const joinLeft = weekDays[i - 1]?.isPracticed;
          const joinRight = weekDays[i + 1]?.isPracticed;

          return (
            <li className={styles.dayCell} key={day.date}>
              <span className={styles.dayName}>{day.dayName}</span>

              <span className={styles.dateArea}>
                {day.isPracticed && (
                  <span
                    className={`${styles.band} ${joinLeft ? styles.joinLeft : ""} ${
                      joinRight ? styles.joinRight : ""
                    }`}
                    // 한 주 전체에 걸친 그라데이션 중 이 칸 위치만 보이게
                    style={{ backgroundPosition: `${(i / 6) * 100}% 0` }}
                  />
                )}

                {day.isToday ? (
                  <span className={styles.today} aria-label={`오늘 ${day.date}일`}>
                    <FlameIcon />
                    <span className={styles.todayNumber}>{day.date}</span>
                  </span>
                ) : (
                  <span className={styles.date}>{day.date}</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>

      <div className={styles.side}>
        <p className={styles.summary}>
          이번 주 {practicedCount}일 접속 · {currentStreakDays}일 연속
        </p>

        <Link className={styles.calendarLink} to="/calendar">
          전체 캘린더 →
        </Link>
      </div>
    </section>
  );
}
