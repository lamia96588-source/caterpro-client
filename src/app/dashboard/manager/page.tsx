import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { ManagerBookingsTable } from "@/features/bookings/bookings-table";
import type { BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import type { ManagerSummary } from "@/features/manager/types";
import { formatBdt } from "@/lib/format";
import { serverApi, serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Catering Manager dashboard" };

function Section({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl">{title}</h2>
        <Link href={href} className="font-semibold underline underline-offset-4">
          See all
        </Link>
      </div>
      {children}
    </section>
  );
}

export default async function ManagerDashboard() {
  await requireRole("manager");
  const [summary, requests, events] = await Promise.all([
    serverApi<ManagerSummary>("/api/manager/summary"),
    serverApiPage<BookingSummary>("/api/manager/bookings?group=pending&limit=5"),
    serverApiPage<BookingSummary>("/api/manager/bookings?group=active&limit=5"),
  ]);

  return (
    <>
      <PageTitle title="Overview">
        <Link href="/dashboard/manager/packages/new" className={buttonVariants()}>
          Add a package
        </Link>
      </PageTitle>
      <Stats
        items={[
          { label: "Catering packages", value: summary.packages },
          { label: "Total booking requests", value: summary.total },
          { label: "Confirmed bookings", value: summary.confirmed },
          { label: "Completed events", value: summary.completed },
          { label: "Awaiting payment", value: summary.awaitingPayment },
          { label: "Total revenue", value: formatBdt(summary.revenue) },
        ]}
      />
      <Section title="Waiting for your answer" href="/dashboard/manager/bookings">
        {requests.data.length > 0 ? (
          <ManagerBookingsTable rows={requests.data} />
        ) : (
          <Notice title="No open requests">New booking requests from customers appear here.</Notice>
        )}
      </Section>
      <Section title="Next events" href="/dashboard/manager/events">
        {events.data.length > 0 ? (
          <ManagerBookingsTable rows={events.data} />
        ) : (
          <Notice title="No events planned">Requests you accept appear here, nearest first.</Notice>
        )}
      </Section>
    </>
  );
}
