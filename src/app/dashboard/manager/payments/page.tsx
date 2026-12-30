import type { Metadata } from "next";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { requireRole } from "@/features/auth/session";
import { ManagerBookingsTable } from "@/features/bookings/bookings-table";
import { PaymentsTable } from "@/features/bookings/payments-table";
import type { BookingSummary, Payment } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import type { ManagerSummary } from "@/features/manager/types";
import { formatBdt } from "@/lib/format";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApi, serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Payments and revenue" };

export default async function ManagerPayments({
  searchParams,
}: PageProps<"/dashboard/manager/payments">) {
  await requireRole("manager");
  const query = pickQuery(await searchParams, ["page"]);
  const [summary, unpaid, payments] = await Promise.all([
    serverApi<ManagerSummary>("/api/manager/summary"),
    serverApiPage<BookingSummary>("/api/manager/bookings?group=unpaid&limit=24"),
    serverApiPage<Payment>(withQuery("/api/payments", query)),
  ]);

  return (
    <>
      <PageTitle title="Payments and revenue" />
      <Stats
        items={[
          { label: "Total revenue received", value: formatBdt(summary.revenue) },
          { label: "Successful transactions", value: summary.transactions },
          { label: "Pending payments", value: formatBdt(summary.awaitingAmount) },
          { label: "Events awaiting payment", value: summary.awaitingPayment },
        ]}
      />
      <h2 className="mt-10 mb-4 text-xl">Completed events awaiting payment</h2>
      {unpaid.data.length > 0 ? (
        <ManagerBookingsTable rows={unpaid.data} />
      ) : (
        <Notice title="Nothing to collect">Every completed event has been paid.</Notice>
      )}
      <h2 className="mt-10 mb-4 text-xl">Transactions</h2>
      <PaymentsTable rows={payments.data} showCustomer />
      <Pagination path="/dashboard/manager/payments" query={query} meta={payments.meta} />
    </>
  );
}
