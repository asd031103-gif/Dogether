import { Link } from "react-router-dom";
import styles from "./WeekPracticeStrip.module.css";

export function FlameIcon({ className = styles.flame }) {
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

// 주간 실천 띠
// 듀오링고 연속 학습(스트릭) 기획 참고
export default function WeekPracticeStrip({
  monthLabel,
  weekDays,
  currentStreakDays,
}) {
  const practicedCount = weekDays.filter((day) => day.isPracticed).length;

  return (
    <section className={styles.strip}>
      <strong className={styles.monthLabel}>{monthLabel}월</strong>

      <ol className={styles.weekDays}>
        {weekDays.map((day, i) => {
          const joinLeft = i > 0 && weekDays[i - 1].isPracticed;
          const joinRight = i < weekDays.length - 1 && weekDays[i + 1].isPracticed;

          return (
            <li className={styles.dayCell} key={day.date}>
              <span className={styles.dayName}>{day.dayName}</span>

              <span className={styles.dateArea}>
                {day.isPracticed && (
                  <span
                    className={`${styles.band} ${joinLeft ? styles.joinLeft : ""} ${
                      joinRight ? styles.joinRight : ""
                    }`}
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
