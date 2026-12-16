import type { FC } from "react";
import { useAuth } from "@/shared/auth";
import styles from "./Header.module.css";

export const Header: FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect width="36" height="36" rx="9" fill="var(--color-primary)" />
            <g stroke="white" fill="none" strokeWidth="2" strokeLinecap="round">
              <circle cx="15" cy="13" r="4" />
              <path d="M7 27v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1M23 9a4 4 0 0 1 0 8M25 21a6 6 0 0 1 4 6" />
            </g>
          </svg>
          Employee Manager
        </div>
        <span className={styles.email}>{user?.email}</span>
        <button className={styles.logout} type="button" onClick={logout}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 4H4v16h6M10 12h11m-5-5 5 5-5 5" />
          </svg>
          Выйти
        </button>
      </div>
    </header>
  );
};
