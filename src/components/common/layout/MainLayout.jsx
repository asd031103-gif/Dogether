import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import styles from "./MainLayout.module.css";

function MainLayout() {
  return (
    <div className={styles.mainLayout}>
      <div className={styles.layoutBody}>
        <Sidebar />

        <main className={styles.mainContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
