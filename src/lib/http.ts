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

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
  timeoutMs?: number;
}

export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface Page<T> {
  data: T[];
  meta: PageMeta;
}

async function send(
  path: string,
  { method = "GET", body, token, timeoutMs = 15_000 }: RequestOptions = {},
) {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body !== undefined && { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    throw new ApiError("We could not reach the server. Check your connection.", 0);
  }

  if (response.status === 204) return { data: undefined };
  const json = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      json?.error?.message ?? "Something went wrong. Please try again.",
      response.status,
      json?.error?.fields,
    );
  }
  return json;
}

/** Calls the Express API. Works on the server and in the browser. */
export async function request<T>(path: string, options?: RequestOptions): Promise<T> {
  return (await send(path, options)).data;
}

/** For lists that come in pages. */
export const requestPage = <T>(path: string, options?: RequestOptions): Promise<Page<T>> =>
  send(path, options);
