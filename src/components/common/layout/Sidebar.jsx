import { NavLink } from "react-router-dom";

import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <NavLink to="/" end>
          Todo
        </NavLink>

        <NavLink to="/timer">
           Timer
        </NavLink>

        <NavLink to="/statistics">
          Statistic
        </NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;