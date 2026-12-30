import type { Metadata } from "next";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { requireRole } from "@/features/auth/session";
import { CustomerBookingsTable } from "@/features/bookings/bookings-table";
import type { BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { currentTab, Tabs } from "@/features/dashboard/tabs";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "My bookings" };

const PATH = "/dashboard/customer/bookings";
const tabs = [
  ["all", "All"],
  ["pending", "Pending"],
  ["active", "Confirmed"],
  ["completed", "Completed"],
  ["unpaid", "Awaiting payment"],
  ["rejected", "Rejected"],
  ["cancelled", "Cancelled"],
] as const;

export default async function CustomerBookings({
  searchParams,
}: PageProps<"/dashboard/customer/bookings">) {
  await requireRole("customer");
  const query = pickQuery(await searchParams, ["group", "page"]);
  const { data, meta } = await serverApiPage<BookingSummary>(withQuery("/api/bookings", query));

  return (
    <>
      <PageTitle title="My bookings" />
      <Tabs path={PATH} tabs={tabs} current={currentTab(tabs, query.group)} />
      {data.length > 0 ? (
        <CustomerBookingsTable rows={data} />
      ) : (
        <Notice title="No bookings here">Bookings with this status will show up in this list.</Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
