import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { request, requestPage } from "@/lib/http";
import { pickQuery, withQuery } from "@/lib/query";
import { PackageCard, PackageCardSkeleton } from "./package-card";
import { PackageFilters } from "./package-filters";
import type { Category, PackageSummary } from "./types";

const FILTERS = ["search", "category", "minPrice", "maxPrice", "sort", "page"] as const;

const grid = "grid gap-6 sm:grid-cols-2 xl:grid-cols-3";

interface Props {
  path: string;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Search, filters, results and page links. Used by the site and the customer dashboard. */
export async function PackageExplorer({ path, searchParams }: Props) {
  const query = pickQuery(await searchParams, FILTERS);
  const [categories, results] = await Promise.all([
    request<Category[]>("/api/categories").catch(() => []),
    requestPage<PackageSummary>(withQuery("/api/packages", query)).catch(() => null),
  ]);

  return (
    <>
      <PackageFilters query={query} categories={categories} />
      {!results ? (
        <div className="mt-8">
          <Notice title="Packages did not load">
            Our server is not answering right now. Please refresh the page in a moment.
          </Notice>
        </div>
      ) : (
        <>
          <p role="status" className="mt-8 mb-5 text-muted-foreground">
            {results.meta.total} {results.meta.total === 1 ? "package" : "packages"} found
          </p>
          {results.data.length === 0 ? (
            <Notice title="No packages match">
              Try another name, a wider price range or all categories.
            </Notice>
          ) : (
            <ul className={grid}>
              {results.data.map((item) => (
                <li key={item._id}>
                  <PackageCard item={item} />
                </li>
              ))}
            </ul>
          )}
          <Pagination path={path} query={query} meta={results.meta} />
        </>
      )}
    </>
  );
}

export function PackageExplorerSkeleton() {
  return (
    <div role="status" aria-label="Loading packages">
      <div className="h-28 animate-pulse rounded-xl bg-muted" />
      <div className="mt-8 mb-5 h-6 w-36 animate-pulse rounded bg-muted" />
      <div className={grid}>
        {[0, 1, 2].map((key) => (
          <PackageCardSkeleton key={key} />
        ))}
      </div>
    </div>
  );
}
