import type { Metadata } from "next";
import Link from "next/link";
import { BarList } from "@/features/admin/bar-list";
import { RevenueChart } from "@/features/admin/revenue-chart";
import type { PlatformSummary } from "@/features/admin/types";
import { requireRole } from "@/features/auth/session";
import { AdminBookingsTable } from "@/features/bookings/bookings-table";
import { statusLabel } from "@/features/bookings/status-badge";
import type { BookingStatus, BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import { Notice } from "@/components/notice";
import { formatBdt } from "@/lib/format";
import { serverApi, serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Admin dashboard" };

// The order a booking moves through, so the chart keeps its shape every day
const statusOrder: BookingStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "in_progress",
  "completed",
  "rejected",
  "cancelled",
];

export default async function AdminDashboard() {
  await requireRole("admin");
  const [summary, unpaid] = await Promise.all([
    serverApi<PlatformSummary>("/api/admin/summary"),
    serverApiPage<BookingSummary>("/api/admin/bookings?group=unpaid&limit=5"),
  ]);
  const { totals } = summary;
  const byStatus = new Map(summary.bookingStatuses.map((row) => [row.status, row.bookings]));

  return (
    <>
      <PageTitle title="Overview" />
      <Stats
        items={[
          { label: "Registered customers", value: totals.customers },
          { label: "Catering managers", value: totals.managers },
          { label: "Catering packages", value: totals.packages },
          { label: "Total bookings", value: totals.bookings },
          { label: "Completed events", value: totals.completed },
          { label: "Total revenue received", value: formatBdt(totals.revenue) },
        ]}
      />
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.7fr_1fr]">
        <div className="grid gap-6">
          <RevenueChart months={summary.monthlyRevenue} />
          <BarList
            title="Most booked packages"
            unit="bookings"
            empty="The five most booked packages appear here."
            rows={summary.popularPackages.map(({ _id, name, bookings }) => ({
              key: _id,
              label: name,
              value: bookings,
            }))}
          />
        </div>
        <div className="grid gap-6">
          <BarList
            title="Bookings by status"
            unit="bookings"
            empty="Bookings appear here when customers send requests."
            rows={
              totals.bookings === 0
                ? []
                : statusOrder.map((status) => ({
                    key: status,
                    label: statusLabel(status),
                    value: byStatus.get(status) ?? 0,
                  }))
            }
          />
          <BarList
            title="Bookings per catering manager"
            unit="bookings"
            empty="The five busiest managers appear here."
            rows={summary.bookingsByManager.map(({ _id, name, bookings }) => ({
              key: _id,
              label: name,
              value: bookings,
              href: `/dashboard/admin/managers/${_id}`,
            }))}
          />
        </div>
      </div>
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="text-xl">Completed events awaiting payment</h2>
          {totals.awaitingPayment > 0 && (
            <Link
              href="/dashboard/admin/bookings?group=unpaid"
              className="font-semibold underline underline-offset-4"
            >
              See all {totals.awaitingPayment}, {formatBdt(totals.awaitingAmount)}
            </Link>
          )}
        </div>
        {unpaid.data.length > 0 ? (
          <AdminBookingsTable rows={unpaid.data} />
        ) : (
          <Notice title="Nothing to collect">Every completed event has been paid.</Notice>
        )}
      </section>
    </>
  );
}
