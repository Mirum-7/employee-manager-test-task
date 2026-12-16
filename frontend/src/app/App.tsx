import { AuthProvider } from "@/shared/auth";
import { QueryProvider } from "./providers";
import { AppRouter } from "./router";
import "./styles/global.css";

export function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </QueryProvider>
  );
}
