import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { GoogleButton } from "./google-button";
import { safePath } from "./safe-path";
import { isGoogleEnabled } from "./server";
import { getUser } from "./session";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

interface Props {
  searchParams: SearchParams;
  switchTo: { href: "/login" | "/register"; question: string; label: string };
  form: (next: string) => ReactNode;
}

/** The parts login and register share: redirect target, Google, and the switch link. */
export async function AuthPanel({ searchParams, switchTo, form }: Props) {
  const params = await searchParams;
  const next = safePath(params.next);
  if (await getUser()) redirect(next);

  const query = params.next ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <div className="grid gap-6">
      {params.error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {params.error === "account_not_linked"
            ? "This email already has a password account. Log in with your password."
            : "Google login did not finish. Please try again."}
        </p>
      )}
      {form(next)}
      {isGoogleEnabled && (
        <>
          <div className="flex items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
            or
          </div>
          <GoogleButton next={next} />
        </>
      )}
      <p className="text-sm text-muted-foreground">
        {switchTo.question}{" "}
        <Link
          href={`${switchTo.href}${query}`}
          className="font-semibold text-primary underline underline-offset-4"
        >
          {switchTo.label}
        </Link>
      </p>
    </div>
  );
}

export function AuthPanelSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="grid animate-pulse gap-5">
      <div className="h-16 rounded-lg bg-muted" />
      <div className="h-16 rounded-lg bg-muted" />
      <div className="h-12 rounded-lg bg-muted" />
    </div>
  );
}
