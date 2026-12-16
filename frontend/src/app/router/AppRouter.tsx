import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { EmployeesPage } from "@/pages/employees";
import { LoginPage } from "@/pages/login";
import { NotFoundPage } from "@/pages/not-found";
import { RegisterPage } from "@/pages/register";
import { routes } from "@/shared/config";
import { Private } from "./Private";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={routes.root}
          element={<Navigate to={routes.employees} replace />}
        />
        <Route path={routes.login} element={<LoginPage />} />
        <Route path={routes.register} element={<RegisterPage />} />
        <Route
          path={routes.employees}
          element={
            <Private>
              <EmployeesPage />
            </Private>
          }
        />
        <Route path={routes.notFound} element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
