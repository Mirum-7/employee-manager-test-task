import { useQuery } from "@tanstack/react-query";
import { getMe, getToken, type User } from "@/shared/api";

export const currentUserQueryKey = ["auth", "me"] as const;

export function useCurrentUserQuery() {
  return useQuery<User | null>({
    queryKey: currentUserQueryKey,
    queryFn: getMe,
    enabled: Boolean(getToken()),
    staleTime: Infinity,
    networkMode: "always",
  });
}
