import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, type FC, type PropsWithChildren } from "react";
import {
  onUnauthorized,
  removeToken,
  setToken,
  type AuthResponse,
  type User,
} from "@/shared/api";
import { AuthContext } from "./AuthContext";
import { currentUserQueryKey, useCurrentUserQuery } from "./queries";

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
  const queryClient = useQueryClient();

  const updateUser = useCallback((user: User | null) => {
    void queryClient.cancelQueries({ queryKey: currentUserQueryKey, exact: true });
    queryClient.setQueryData<User | null>(currentUserQueryKey, user);
  }, [queryClient]);

  const logout = useCallback(() => {
    removeToken();
    updateUser(null);
  }, [updateUser]);

  useEffect(() => onUnauthorized(logout), [logout]);

  const { data: user = null, isLoading, isError, refetch } = useCurrentUserQuery();

  function setSession(session: AuthResponse) {
    setToken(session.token);
    updateUser(session.user);
  }

  if (isError) {
    return (
      <div role="alert">
        <p>Не удалось проверить авторизацию.</p>
        <button type="button" onClick={() => void refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{ isAuth: user !== null, isLoading, user, setSession, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
