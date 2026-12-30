import { authClient } from "@/features/auth/client";
import { ApiError, request, type RequestOptions } from "./http";

let cached: { token: string; expiresAt: number } | null = null;

export const clearToken = () => {
  cached = null;
};

async function getToken() {
  if (cached && cached.expiresAt - Date.now() > 30_000) return cached.token;

  const { data } = await authClient.token();
  if (!data?.token) throw new ApiError("Please log in to continue.", 401);

  const payload = data.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  cached = { token: data.token, expiresAt: JSON.parse(atob(payload)).exp * 1000 };
  return cached.token;
}

/** Calls a protected endpoint from the browser with a Better Auth JWT. */
export async function api<T>(path: string, options: Omit<RequestOptions, "token"> = {}) {
  const token = await getToken();
  try {
    return await request<T>(path, { ...options, token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) clearToken();
    throw error;
  }
}
