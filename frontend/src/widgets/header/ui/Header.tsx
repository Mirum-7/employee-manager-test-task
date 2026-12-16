import type { FC } from "react";
import { Logo, LogoutIcon } from "@/shared/assets/icons";
import { useAuth } from "@/shared/auth";
import styles from "./Header.module.css";

export const Header: FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Logo aria-hidden="true" />
          Employee Manager
        </div>
        <span className={styles.email}>{user?.email}</span>
        <button className={styles.logout} type="button" onClick={logout}>
          <LogoutIcon aria-hidden="true" />
          Выйти
        </button>
      </div>
    </header>
  );
};
