import { NavLink } from "react-router-dom";

import styles from "./Sidebar.module.css";

const navItems = [
  { label: "홈", to: "/", end: true },
  { label: "캘린더", to: "/calender" },
  { label: "타이머", to: "/timer" },
  { label: "통계", to: "/statistics" },
  { label: "목표", to: "/goals" },
  { label: "소셜", to: "/socials" },
  { label: "둘러보기", to: "/explore" }
];

const navClassName = ({ isActive }) =>
  `${styles.navItem} ${isActive ? styles.active : ""}`;

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.navigation} aria-label="주요 메뉴">
        {navItems.map((item) => (
          <NavLink
            className={navClassName}
            end={item.end}
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.bottomArea}>
        <nav>
        <NavLink className={styles.profileButton} type="button" to="/profiles">
          유빈
        </NavLink>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
