"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { ROLE_LABELS, type Role } from "./roles";

interface Account {
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  business?: { name: string } | null;
}

type State =
  | { step: "loading" }
  | { step: "ready"; account: Account }
  | { step: "failed"; message: string };

/** Loads the account from the Express API, so it also proves the token works. */
export function AccountCard({ title }: { title: string }) {
  const [state, setState] = useState<State>({ step: "loading" });

  const load = useCallback(
    () =>
      api<Account>("/api/account").then(
        (account) => setState({ step: "ready", account }),
        (error: Error) => setState({ step: "failed", message: error.message }),
      ),
    [],
  );

  useEffect(() => {
    void load();
  }, [load]);

  function retry() {
    setState({ step: "loading" });
    void load();
  }

  return (
    <section>
      <h1 className="text-3xl">{title}</h1>
      <div className="mt-6 max-w-xl rounded-xl border bg-card p-6">
        {state.step === "loading" && (
          <div role="status" aria-label="Loading account" className="h-32 animate-pulse rounded-lg bg-muted" />
        )}
        {state.step === "failed" && (
          <div role="alert" className="grid justify-items-start gap-4">
            <p>{state.message}</p>
            <Button variant="outline" onClick={retry}>
              Try again
            </Button>
          </div>
        )}
        {state.step === "ready" && (
          <dl className="grid grid-cols-[7rem_1fr] gap-y-3 [&_dd]:font-medium [&_dd]:break-words [&_dt]:text-muted-foreground">
            <dt>Name</dt>
            <dd>{state.account.name}</dd>
            <dt>Email</dt>
            <dd>{state.account.email}</dd>
            <dt>Phone</dt>
            <dd>{state.account.phone ?? "Not added"}</dd>
            <dt>Account</dt>
            <dd>{ROLE_LABELS[state.account.role]}</dd>
            {state.account.business && (
              <>
                <dt>Business</dt>
                <dd>{state.account.business.name}</dd>
              </>
            )}
          </dl>
        )}
      </div>
    </section>
  );
}
