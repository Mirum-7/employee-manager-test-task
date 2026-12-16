import type { FC } from "react";
import { CreateEmployeeForm } from "@/widgets/create-employee";
import { EmployeesTable } from "@/widgets/employees-table";
import { Header } from "@/widgets/header";
import styles from "./EmployeesPage.module.css";

export const EmployeesPage: FC = () => {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>Сотрудники</h1>
        <CreateEmployeeForm />
        <EmployeesTable />
      </main>
    </>
  );
};
