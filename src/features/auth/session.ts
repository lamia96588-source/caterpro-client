import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Role } from "./roles";
import { auth } from "./server";

export const getUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

/** For private pages. Sends visitors to login, and wrong roles to a clear page. */
export async function requireRole(...allowed: Role[]) {
  const user = await getUser();
  if (!user) redirect("/login");
  if (!allowed.includes(user.role as Role)) redirect("/unauthorized");
  return user;
}
