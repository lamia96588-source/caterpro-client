import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { formatDate } from "@/lib/format";
import { AccountStatus } from "./account-status";
import type { ManagerUser, User } from "./types";

const shared = {
  person: {
    label: "Name",
    cell: (row) => (
      <div className="min-w-0">
        <p className="font-semibold">{row.name}</p>
        <p className="text-sm break-all text-muted-foreground">{row.email}</p>
      </div>
    ),
  },
  bookings: { label: "Bookings", cell: (row) => row.bookingCount },
  joined: { label: "Joined", cell: (row) => <span className="whitespace-nowrap">{formatDate(row.createdAt)}</span> },
  status: { label: "Account", cell: (row) => <AccountStatus status={row.status} /> },
} satisfies Record<string, Column<User>>;

const details = (path: string): Column<User> => ({
  label: "Details",
  cell: (row) => (
    <Link
      href={`${path}/${row._id}`}
      aria-label={`View ${row.name}`}
      className={buttonVariants({ variant: "outline" })}
    >
      View
    </Link>
  ),
});

export function ManagersTable({ rows }: { rows: ManagerUser[] }) {
  const business: Column<ManagerUser> = {
    label: "Business",
    cell: (row) => row.business?.name ?? <span className="text-muted-foreground">Not added yet</span>,
  };
  const packages: Column<ManagerUser> = { label: "Packages", cell: (row) => row.packageCount };
  const { person, bookings, joined, status } = shared;
  return (
    <DataTable
      caption="Catering managers"
      rows={rows}
      columns={[person, business, packages, bookings, joined, status, details("/dashboard/admin/managers")]}
    />
  );
}

export function CustomersTable({ rows }: { rows: User[] }) {
  const phone: Column<User> = {
    label: "Phone",
    cell: (row) => row.phone ?? <span className="text-muted-foreground">Not added</span>,
  };
  const { person, bookings, joined, status } = shared;
  return (
    <DataTable
      caption="Customers"
      rows={rows}
      columns={[person, phone, bookings, joined, status, details("/dashboard/admin/customers")]}
    />
  );
}
