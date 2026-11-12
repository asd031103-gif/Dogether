import styles from "./Sidebar.module.css";

const navItems = [
  { label: "홈", href: "#home", isActive: true },
  { label: "캘린더", href: "#calendar", isActive: false },
  { label: "목표", href: "#goals", isActive: false },
  { label: "타이머", href: "#timer", isActive: false },
  { label: "통계", href: "#statistics", isActive: false },
  { label: "둘러보기", href: "#explore", isActive: false },
  { label: "친구", href: "#friends", isActive: false },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.navigation} aria-label="주요 메뉴">
        {navItems.map((item) => (
          <a
            className={`${styles.navItem} ${
              item.isActive ? styles.active : ""
            }`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className={styles.bottomArea}>
        <button className={styles.profileButton} type="button">
          유빈
        </button>

        <a className={styles.navItem} href="#settings">
          설정
        </a>
      </div>
    </aside>
  );
}
