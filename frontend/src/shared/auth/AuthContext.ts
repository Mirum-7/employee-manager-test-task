import { createContext } from "react";
import type { AuthResponse, User } from "@/shared/api";

interface AuthContextValue {
  isAuth: boolean;
  isLoading: boolean;
  user: User | null;
  setSession: (session: AuthResponse) => undefined;
  logout: () => undefined;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
