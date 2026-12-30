import type { Metadata } from "next";
import Link from "next/link";
import { FoodImage } from "@/components/food-image";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { PageTitle } from "@/features/dashboard/page-title";
import { SaleStatus } from "@/features/manager/sale-status";
import type { ManagerPackageSummary } from "@/features/manager/types";
import { formatBdt } from "@/lib/format";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Your packages" };

const PATH = "/dashboard/manager/packages";

const columns: Column<ManagerPackageSummary>[] = [
  {
    label: "Package",
    cell: (row) => (
      <div className="flex items-center gap-4 text-left">
        <div className="relative h-14 w-19 shrink-0 overflow-hidden rounded-lg bg-muted">
          <FoodImage src={row.image} sizes="76px" />
        </div>
        <div>
          <p className="font-semibold">{row.name}</p>
          <p className="text-sm text-muted-foreground">{row.category.name}</p>
        </div>
      </div>
    ),
  },
  { label: "Per person", cell: (row) => <span className="whitespace-nowrap">{formatBdt(row.pricePerPerson)}</span> },
  { label: "Min guests", cell: (row) => row.minGuests },
  { label: "Menu items", cell: (row) => row.menuCount },
  { label: "Bookings", cell: (row) => row.bookingCount },
  { label: "Status", cell: (row) => <SaleStatus {...row} /> },
  {
    label: "Manage",
    cell: (row) => (
      <div className="flex gap-2">
        <Link
          href={`${PATH}/${row._id}`}
          aria-label={`View ${row.name}`}
          className={buttonVariants({ variant: "outline" })}
        >
          View
        </Link>
        <Link
          href={`${PATH}/${row._id}/edit`}
          aria-label={`Edit ${row.name}`}
          className={buttonVariants({ variant: "outline" })}
        >
          Edit
        </Link>
      </div>
    ),
  },
];

export default async function ManagerPackages({
  searchParams,
}: PageProps<"/dashboard/manager/packages">) {
  await requireRole("manager");
  const query = pickQuery(await searchParams, ["page"]);
  const { data, meta } = await serverApiPage<ManagerPackageSummary>(
    withQuery("/api/manager/packages", query),
  );

  return (
    <>
      <PageTitle title="Your packages">
        <Link href={`${PATH}/new`} className={buttonVariants()}>
          Add a package
        </Link>
      </PageTitle>
      {data.length > 0 ? (
        <DataTable caption="Your packages" columns={columns} rows={data} />
      ) : (
        <Notice title="No packages yet">
          Add your first package with its full menu, and customers can start booking.
        </Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
