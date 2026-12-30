import type { Metadata } from "next";
import { Field } from "@/components/form/field";
import { FilterForm } from "@/components/form/filter-form";
import { SelectField } from "@/components/form/select-field";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { requireRole } from "@/features/auth/session";
import { AdminBookingsTable } from "@/features/bookings/bookings-table";
import type { BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApi, serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "All bookings" };

const PATH = "/dashboard/admin/bookings";

export default async function AdminBookings({ searchParams }: PageProps<"/dashboard/admin/bookings">) {
  await requireRole("admin");
  const query = pickQuery(await searchParams, [
    "search",
    "manager",
    "date",
    "group",
    "payment",
    "customer",
    "page",
  ]);
  const [{ data, meta }, managers] = await Promise.all([
    serverApiPage<BookingSummary>(withQuery("/api/admin/bookings", query)),
    serverApi<{ _id: string; name: string }[]>("/api/admin/bookings/managers"),
  ]);

  return (
    <>
      <PageTitle title="All bookings" />
      <FilterForm label="Filter bookings" query={query} className="lg:grid-cols-3 xl:grid-cols-5">
        <Field
          label="Customer name"
          name="search"
          type="search"
          maxLength={80}
          defaultValue={query.search}
        />
        <SelectField label="Caterer" name="manager" defaultValue={query.manager ?? ""}>
          <option value="">All caterers</option>
          {managers.map(({ _id, name }) => (
            <option key={_id} value={_id}>
              {name}
            </option>
          ))}
        </SelectField>
        <Field label="Event date" name="date" type="date" defaultValue={query.date} />
        <SelectField label="Booking status" name="group" defaultValue={query.group ?? ""}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="upcoming">Confirmed and preparation</option>
          <option value="ongoing">In progress</option>
          <option value="completed">Completed</option>
          <option value="unpaid">Completed, awaiting payment</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </SelectField>
        <SelectField label="Payment status" name="payment" defaultValue={query.payment ?? ""}>
          <option value="">All payments</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </SelectField>
        {query.customer && <input type="hidden" name="customer" defaultValue={query.customer} />}
      </FilterForm>
      <p role="status" className="mt-7 mb-4 text-muted-foreground">
        {meta.total} {meta.total === 1 ? "booking" : "bookings"} found
      </p>
      {data.length > 0 ? (
        <AdminBookingsTable rows={data} />
      ) : (
        <Notice title="No bookings match">Change a filter, or clear them all.</Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
