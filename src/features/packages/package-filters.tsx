"use client";

import { LoaderCircle } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { Field } from "@/components/form/field";
import { SelectField } from "@/components/form/select-field";
import { Button } from "@/components/ui/button";
import { withQuery, type Query } from "@/lib/query";
import type { Category } from "./types";

interface Props {
  query: Query;
  categories: Category[];
}

function fillInputs(form: HTMLFormElement | null, params: URLSearchParams) {
  for (const input of form?.elements ?? []) {
    if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement) {
      input.value = params.get(input.name) ?? "";
    }
  }
}

/** Changes the URL, and the page asks the API again with the new filters. */
export function PackageFilters({ query, categories }: Props) {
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
      aria-label="Filter packages"
      className="grid items-end gap-4 rounded-xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.4fr_0.8fr_0.8fr_1.2fr]"
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
      onChange={() => {
        clearTimeout(timer.current);
        timer.current = setTimeout(apply, 400);
      }}
    >
      <Field
        label="Package name"
        name="search"
        type="search"
        maxLength={80}
        placeholder="Kacchi, lunch, grill"
        defaultValue={query.search}
      />
      <SelectField label="Category" name="category" defaultValue={query.category ?? ""}>
        <option value="">All categories</option>
        {categories.map(({ slug, name }) => (
          <option key={slug} value={slug}>
            {name}
          </option>
        ))}
      </SelectField>
      <Field
        label="Min price"
        name="minPrice"
        type="number"
        min={0}
        inputMode="numeric"
        placeholder="BDT"
        defaultValue={query.minPrice}
      />
      <Field
        label="Max price"
        name="maxPrice"
        type="number"
        min={0}
        inputMode="numeric"
        placeholder="BDT"
        defaultValue={query.maxPrice}
      />
      <SelectField label="Sort by" name="sort" defaultValue={query.sort ?? ""}>
        <option value="">Newest first</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </SelectField>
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
