"use client";

import { cn } from "cn";
import { LoaderCircle } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { withQuery, type Query } from "@/lib/query";

interface Props {
  label: string;
  query: Query;
  /** Inputs whose names are the query keys. */
  children: ReactNode;
  className?: string;
}

function fillInputs(form: HTMLFormElement | null, params: URLSearchParams) {
  for (const input of form?.elements ?? []) {
    if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement) {
      input.value = params.get(input.name) ?? "";
    }
  }
}

/** Changes the URL, and the page asks the API again with the new filters. */
export function FilterForm({ label, query, children, className }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    // The browser's back button changes the URL without touching the inputs
    const fillFromUrl = () =>
      fillInputs(formRef.current, new URLSearchParams(window.location.search));
    window.addEventListener("popstate", fillFromUrl);
    return () => {
      window.removeEventListener("popstate", fillFromUrl);
      clearTimeout(timer.current);
    };
  }, []);

  function apply() {
    clearTimeout(timer.current);
    if (!formRef.current) return;
    const values = Object.fromEntries(new FormData(formRef.current)) as Query;
    startTransition(() => router.replace(withQuery(pathname, values), { scroll: false }));
  }

  function clear() {
    fillInputs(formRef.current, new URLSearchParams());
    apply();
  }

  const hasFilters = Object.keys(query).some((key) => key !== "page");

  return (
    <form
      ref={formRef}
      role="search"
      aria-label={label}
      className={cn(
        "grid items-end gap-4 rounded-xl border bg-card p-5 sm:grid-cols-2",
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
      onChange={() => {
        clearTimeout(timer.current);
        timer.current = setTimeout(apply, 400);
      }}
    >
      {children}
      {(hasFilters || isPending) && (
        <div className="flex items-center gap-3 sm:col-span-full">
          {hasFilters && (
            <Button type="button" variant="outline" onClick={clear}>
              Clear filters
            </Button>
          )}
          {isPending && (
            <LoaderCircle role="status" aria-label="Updating" className="size-5 animate-spin" />
          )}
        </div>
      )}
    </form>
  );
}
