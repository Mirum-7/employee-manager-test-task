import type { FC, PropsWithChildren } from "react";
import { Logo } from "@/shared/assets/icons";
import { Card } from "../card";
import styles from "./CenteredLayout.module.css";

export const CenteredLayout: FC<PropsWithChildren> = ({ children }) => (
  <main className={styles.page}>
    <Card className={styles.card}>
      <div className={styles.brand}>
        <Logo width="32" height="32" aria-hidden="true" />
        Employee Manager
      </div>
      {children}
    </Card>
  </main>
);
