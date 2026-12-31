import "server-only";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { auth, connectDb } from "@/features/auth/server";
import { ApiError, request, requestPage } from "./http";

const getToken = cache(async () => {
  const requestHeaders = await headers();
  await connectDb();
  const { token } = await auth.api.getToken({ headers: requestHeaders });
  return token;
});

async function withToken<T>(send: (token: string) => Promise<T>) {
  try {
    return await send(await getToken());
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    // The role or account status changed since the page was opened
    if (error instanceof ApiError && error.status === 403) redirect("/unauthorized");
    throw error;
  }
}

/** Protected reads for server components. Changes go through `api` in the browser. */
export const serverApi = <T>(path: string) =>
  withToken((token) => request<T>(path, { token }));

export const serverApiPage = <T>(path: string) =>
  withToken((token) => requestPage<T>(path, { token }));
