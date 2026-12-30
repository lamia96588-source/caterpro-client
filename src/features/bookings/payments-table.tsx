import { Notice } from "@/components/notice";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { formatBdt, formatDate } from "@/lib/format";
import { PaymentBadge } from "./status-badge";
import type { Payment } from "./types";

const columns: Column<Payment>[] = [
  { label: "Transaction", cell: (row) => <span className="font-semibold break-all">{row.transactionId}</span> },
  { label: "Package", cell: (row) => row.packageName },
  { label: "Date", cell: (row) => formatDate(row.createdAt) },
  { label: "Amount", cell: (row) => formatBdt(row.amount) },
  { label: "Method", cell: (row) => row.method ?? "Not chosen" },
  { label: "Status", cell: (row) => <PaymentBadge status={row.status} /> },
];

const customer: Column<Payment> = {
  label: "Customer",
  cell: (row) => row.customer?.name ?? "Deleted account",
};

export function PaymentsTable({ rows, showCustomer }: { rows: Payment[]; showCustomer?: boolean }) {
  if (rows.length === 0) {
    return <Notice title="No payments yet">Payments appear here after a completed event is paid.</Notice>;
  }
  return (
    <DataTable
      caption="Payments"
      rows={rows}
      columns={showCustomer ? [customer, ...columns] : columns}
    />
  );
}
