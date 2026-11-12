import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoMark} />
        <h1>Dogether</h1>
      </div>

      <div className={styles.headerRight}>
        {/* 추후 상단 컴포넌트 추가 */}
      </div>
    </header>
  );
}

export default Header;
