import styles from "./InfoIcon.module.css";

const ICONS = {
  title: "✏️",
  date: "📅",
  priority: "⭐",
  category: "🏷️",
  goal: "🚩",
  status: "✅",
  memo: "📝",
  clock: "🕑",
  timer: "⏳",
};

export default function InfoIcon({ name, className = "" }) {
  return (
    <span className={`${styles.icon} ${className}`} aria-hidden="true">
      {ICONS[name]}
    </span>
  );
}
