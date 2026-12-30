import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { CustomerBookingsTable } from "@/features/bookings/bookings-table";
import type { BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import { formatBdt } from "@/lib/format";
import { serverApi, serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Customer dashboard" };

type Summary = Record<"total" | "pending" | "confirmed" | "completed" | "amountPaid", number>;

export default async function CustomerDashboard() {
  await requireRole("customer");
  const [summary, recent] = await Promise.all([
    serverApi<Summary>("/api/bookings/summary"),
    serverApiPage<BookingSummary>("/api/bookings?limit=5"),
  ]);

  return (
    <>
      <PageTitle title="Overview">
        <Link href="/dashboard/customer/packages" className={buttonVariants()}>
          Book an event
        </Link>
      </PageTitle>
      <Stats
        items={[
          { label: "Total bookings", value: summary.total },
          { label: "Pending requests", value: summary.pending },
          { label: "Confirmed bookings", value: summary.confirmed },
          { label: "Completed events", value: summary.completed },
          { label: "Total amount paid", value: formatBdt(summary.amountPaid) },
        ]}
      />
      <div className="mt-10 mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl">Recent bookings</h2>
        {recent.meta.total > recent.data.length && (
          <Link
            href="/dashboard/customer/bookings"
            className="font-semibold underline underline-offset-4"
          >
            See all
          </Link>
        )}
      </div>
      {recent.data.length > 0 ? (
        <CustomerBookingsTable rows={recent.data} />
      ) : (
        <Notice title="No bookings yet">
          Choose a package, pick your event date and send a request. It will show up here.
        </Notice>
      )}
    </>
  );
}
