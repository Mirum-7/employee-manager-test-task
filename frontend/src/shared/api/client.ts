import axios from "axios";
import { getToken } from "./token";

const clientConfig = {
  baseURL: "/api",
  allowAbsoluteUrls: false,
};

export const publicApiClient = axios.create(clientConfig);
export const privateApiClient = axios.create(clientConfig);

privateApiClient.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

export function onUnauthorized(logout: () => undefined) {
  const id = privateApiClient.interceptors.response.use(undefined, (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const token = getToken();

      if (token && error.config?.headers.get("Authorization") === `Bearer ${token}`) {
        logout();
      }
    }

    return Promise.reject(error);
  });

  return () => privateApiClient.interceptors.response.eject(id);
}
