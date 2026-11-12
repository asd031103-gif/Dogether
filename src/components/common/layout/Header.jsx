import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="#home">
        <span className={styles.logoMark} />
        Dogether
      </a>
    </header>
  );
}
