import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { formatBdt, formatDate } from "@/lib/format";
import { BookingBadge, BookingPaymentBadge } from "./status-badge";
import type { BookingSummary } from "./types";

const shared = {
  package: { label: "Package", cell: (row) => <span className="font-semibold">{row.package.name}</span> },
  date: { label: "Event date", cell: (row) => <span className="whitespace-nowrap">{formatDate(row.eventAt)}</span> },
  guests: { label: "Guests", cell: (row) => row.guests },
  total: { label: "Total", cell: (row) => <span className="whitespace-nowrap">{formatBdt(row.totalAmount)}</span> },
  status: { label: "Status", cell: (row) => <BookingBadge status={row.status} /> },
  payment: { label: "Payment", cell: (row) => <BookingPaymentBadge booking={row} /> },
} satisfies Record<string, Column<BookingSummary>>;

const customer: Column<BookingSummary> = {
  label: "Customer",
  cell: (row) => <span className="font-semibold">{row.customer?.name ?? "Deleted account"}</span>,
};

const details = (path: string): Column<BookingSummary> => ({
  label: "Booking",
  cell: (row) => (
    <Link
      href={`${path}/${row._id}`}
      aria-label={`View booking ${row.code}`}
      className={buttonVariants({ variant: "outline" })}
    >
      View
    </Link>
  ),
});

export function CustomerBookingsTable({ rows }: { rows: BookingSummary[] }) {
  const { package: name, date, guests, total, status, payment } = shared;
  return (
    <DataTable
      caption="Your bookings"
      rows={rows}
      columns={[name, date, guests, total, status, payment, details("/dashboard/customer/bookings")]}
    />
  );
}

export function ManagerBookingsTable({ rows }: { rows: BookingSummary[] }) {
  const { package: name, date, guests, total, status } = shared;
  const event: Column<BookingSummary> = {
    label: "Event",
    cell: (row) => (
      <div>
        <p>{row.eventType}</p>
        <p className="max-w-40 truncate text-sm text-muted-foreground">{row.location}</p>
      </div>
    ),
  };
  return (
    <DataTable
      caption="Bookings from customers"
      rows={rows}
      columns={[customer, event, name, date, guests, total, status, details("/dashboard/manager/bookings")]}
    />
  );
}

const caterer: Column<BookingSummary> = {
  label: "Caterer",
  cell: (row) => row.business?.name ?? "No business name",
};

export function AdminBookingsTable({ rows }: { rows: BookingSummary[] }) {
  const { package: name, date, total, status, payment } = shared;
  return (
    <DataTable
      caption="Bookings"
      rows={rows}
      columns={[customer, caterer, name, date, total, status, payment, details("/dashboard/admin/bookings")]}
    />
  );
}
