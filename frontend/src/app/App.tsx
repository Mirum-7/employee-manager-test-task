import type { FC } from "react";
import { AuthProvider } from "@/shared/auth";
import { QueryProvider } from "./providers";
import { AppRouter } from "./router";
import "./styles/global.css";

export const App: FC = () => {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </QueryProvider>
  );
};
