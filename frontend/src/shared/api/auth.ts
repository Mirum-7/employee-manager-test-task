import { privateApiClient, publicApiClient } from "./client";

export interface User {
  id: number;
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

interface Credentials {
  email: string;
  password: string;
}

export async function login(credentials: Credentials) {
  const { data } = await publicApiClient.post<AuthResponse>("/auth/login", credentials);
  return data;
}

export async function register(credentials: Credentials) {
  const { data } = await publicApiClient.post<AuthResponse>("/auth/register", credentials);
  return data;
}

export async function getMe() {
  const { data } = await privateApiClient.get<{ user: User }>("/auth/me");
  return data.user;
}
