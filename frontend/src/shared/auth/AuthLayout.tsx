import type { FC, PropsWithChildren } from "react";
import { Card } from "@/shared/ui";
import styles from "./AuthLayout.module.css";

export const AuthLayout: FC<PropsWithChildren> = ({ children }) => (
  <main className={styles.page}>
    <Card className={styles.card}>
      <div className={styles.brand}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="currentColor" />
          <g stroke="white" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="13" cy="12" r="3.5" />
            <path d="M6.5 23v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M20 9a3.3 3.3 0 0 1 0 6.4M22 17.5q3.5 1 3.5 5" />
          </g>
        </svg>
        Employee Manager
      </div>
      {children}
    </Card>
  </main>
);
