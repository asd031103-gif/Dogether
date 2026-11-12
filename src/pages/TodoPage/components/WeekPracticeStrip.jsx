import styles from "./WeekPracticeStrip.module.css";

export default function WeekPracticeStrip({
  monthLabel,
  weekDays,
  currentStreakDays,
}) {
  const practicedCount = weekDays.filter((day) => day.isPracticed).length;

  return (
    <section className={styles.strip}>
      <strong className={styles.monthLabel}>{monthLabel}월⌄</strong>

      <div className={styles.weekDays}>
        {weekDays.map((day) => (
          <div className={styles.dayCell} key={day.date}>
            <span className={styles.dayName}>{day.dayName}</span>

            <span
              className={`${styles.date} ${
                day.isToday ? styles.today : ""
              }`}
            >
              {day.date}
            </span>

            {day.isPracticed && <span className={styles.practiceDot} />}
          </div>
        ))}
      </div>

      <p className={styles.summary}>
        이번 주 {practicedCount}일 실천 · {currentStreakDays}일 연속
      </p>

      <a className={styles.calendarLink} href="#calendar">
        전체 캘린더 →
      </a>
    </section>
  );
}