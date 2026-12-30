import { authClient } from "@/features/auth/client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Messages by field name, ready to show under form inputs. */
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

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

interface Options {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
}

/** Calls a protected Express endpoint from the browser with a Better Auth JWT. */
export async function api<T>(path: string, { method = "GET", body }: Options = {}) {
  const token = await getToken();

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body !== undefined && { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("We could not reach the server. Check your connection.", 0);
  }

  if (response.status === 204) return undefined as T;
  const json = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401) clearToken();
    throw new ApiError(
      json?.error?.message ?? "Something went wrong. Please try again.",
      response.status,
      json?.error?.fields,
    );
  }
  return json.data as T;
}
