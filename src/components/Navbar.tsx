import { IconBell, IconSettings, IconUser } from "./Icons";
import styles from "./Navbar.module.css";

export function Navbar() {
  return (
    <header className={styles.bar}>
      <a href="#/" className={styles.brand} onClick={(e) => e.preventDefault()}>
        <span className={styles.mark}>B</span>
        <span className={styles.title}>BankVault</span>
      </a>
      <div className={styles.actions}>
        <button type="button" className={styles.iconBtn} aria-label="Notifications">
          <IconBell />
        </button>
        <button type="button" className={styles.iconBtn} aria-label="Settings">
          <IconSettings />
        </button>
        <button type="button" className={styles.avatar} aria-label="Profile">
          <IconUser />
        </button>
      </div>
    </header>
  );
}
