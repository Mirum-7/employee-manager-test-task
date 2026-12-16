import { createContext } from "react";
import type { AuthResponse, User } from "@/shared/api";

interface AuthContextValue {
  isAuth: boolean;
  isLoading: boolean;
  user: User | null;
  setSession: (session: AuthResponse) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
