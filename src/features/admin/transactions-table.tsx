import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PaymentBadge } from "@/features/bookings/status-badge";
import type { Payment } from "@/features/bookings/types";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { formatBdt, formatDate } from "@/lib/format";

const columns: Column<Payment>[] = [
  {
    label: "Transaction",
    cell: (row) => (
      <div>
        <p className="font-semibold break-all">{row.transactionId}</p>
        <p className="text-sm text-muted-foreground">{formatDate(row.createdAt)}</p>
      </div>
    ),
  },
  { label: "Customer", cell: (row) => row.customer?.name ?? "Deleted account" },
  { label: "Caterer", cell: (row) => row.business?.name ?? "No business name" },
  { label: "Amount", cell: (row) => <span className="whitespace-nowrap">{formatBdt(row.amount)}</span> },
  { label: "Method", cell: (row) => row.method ?? "Not chosen" },
  { label: "Status", cell: (row) => <PaymentBadge status={row.status} /> },
  {
    label: "Details",
    cell: (row) => (
      <Link
        href={`/dashboard/admin/transactions/${row._id}`}
        aria-label={`View transaction ${row.transactionId}`}
        className={buttonVariants({ variant: "outline" })}
      >
        View
      </Link>
    ),
  },
];

export const TransactionsTable = ({ rows }: { rows: Payment[] }) => (
  <DataTable caption="Transactions" columns={columns} rows={rows} />
);
