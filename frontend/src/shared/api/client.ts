import axios from "axios";
import { getToken } from "./token";

export const apiClient = axios.create({
  baseURL: "/api",
  allowAbsoluteUrls: false,
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

export function onUnauthorized(logout: () => undefined) {
  const id = apiClient.interceptors.response.use(undefined, (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const token = getToken();

      if (token && error.config?.headers.get("Authorization") === `Bearer ${token}`) {
        logout();
      }
    }

    return Promise.reject(error);
  });

  return () => apiClient.interceptors.response.eject(id);
}
