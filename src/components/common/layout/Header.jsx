import logo from "../../../assets/logo.png";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        {/* 옆에 "Dogether" 글자가 있어서 그림은 읽지 않게 alt를 비운다 */}
        <img src={logo} alt="" className={styles.logoMark} />
        <h1>Dogether</h1>
      </div>

      <div className={styles.headerRight}>
        {/* 추후 상단 컴포넌트 추가 */}
      </div>
    </header>
  );
}

export default Header;
