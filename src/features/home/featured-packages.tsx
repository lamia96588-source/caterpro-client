import { connection } from "next/server";
import { Notice } from "@/components/notice";
import { PackageCard, PackageCardSkeleton } from "@/features/packages/package-card";
import type { PackageSummary } from "@/features/packages/types";
import { request } from "@/lib/http";

const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export async function FeaturedPackages() {
  await connection();
  const items = await request<PackageSummary[]>("/api/packages/featured").catch(() => null);

  if (!items) {
    return (
      <Notice title="Packages did not load">
        Our server is not answering right now. Please refresh the page in a moment.
      </Notice>
    );
  }
  if (items.length === 0) {
    return (
      <Notice title="No featured packages yet">
        Caterers are still adding their menus. Please check back soon.
      </Notice>
    );
  }
  return (
    <ul className={grid}>
      {items.map((item) => (
        <li key={item._id}>
          <PackageCard item={item} />
        </li>
      ))}
    </ul>
  );
}

export function FeaturedPackagesSkeleton() {
  return (
    <div role="status" aria-label="Loading packages" className={grid}>
      {[0, 1, 2].map((key) => (
        <PackageCardSkeleton key={key} />
      ))}
    </div>
  );
}
