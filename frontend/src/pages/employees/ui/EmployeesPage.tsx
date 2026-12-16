import type { FC } from "react";
import { EmployeesTable } from "@/widgets/employees-table";
import { Header } from "@/widgets/header";
import styles from "./EmployeesPage.module.css";

export const EmployeesPage: FC = () => {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>Сотрудники</h1>

        <div className={styles.placeholder}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="9" cy="7" r="4" />
            <path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M19 8v6m-3-3h6" />
          </svg>
          Добавление сотрудника
        </div>

        <EmployeesTable />
      </main>
    </>
  );
};
