import Link from "next/link";
import { FoodImage } from "@/components/food-image";
import { buttonVariants } from "@/components/ui/button";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { SaleStatus } from "@/features/manager/sale-status";
import type { ManagerPackageSummary } from "@/features/manager/types";
import { formatBdt } from "@/lib/format";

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
          <p className="text-sm text-muted-foreground">{row.category?.name}</p>
        </div>
      </div>
    ),
  },
  { label: "Caterer", cell: (row) => row.business?.name ?? "No business name" },
  {
    label: "Per person",
    cell: (row) => <span className="whitespace-nowrap">{formatBdt(row.pricePerPerson)}</span>,
  },
  { label: "Bookings", cell: (row) => row.bookingCount },
  { label: "Home page", cell: (row) => (row.isFeatured ? "Featured" : "No") },
  { label: "Status", cell: (row) => <SaleStatus {...row} /> },
  {
    label: "Manage",
    cell: (row) => (
      <Link
        href={`/dashboard/admin/packages/${row._id}`}
        aria-label={`View ${row.name}`}
        className={buttonVariants({ variant: "outline" })}
      >
        View
      </Link>
    ),
  },
];

export const AdminPackagesTable = ({ rows }: { rows: ManagerPackageSummary[] }) => (
  <DataTable caption="Packages" columns={columns} rows={rows} />
);
