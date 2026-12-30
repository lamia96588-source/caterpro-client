import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { ManagerBookingsTable } from "@/features/bookings/bookings-table";
import type { BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { currentTab, Tabs } from "@/features/dashboard/tabs";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

interface Props {
  title: string;
  path: string;
  tabs: readonly (readonly [value: string, label: string])[];
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** The requests page and the events page are the same list with other tabs. */
export async function ManagerBookingsPage({ title, path, tabs, searchParams }: Props) {
  const query = pickQuery(await searchParams, ["group", "page"]);
  const group = currentTab(tabs, query.group);
  const { data, meta } = await serverApiPage<BookingSummary>(
    withQuery("/api/manager/bookings", { ...query, group }),
  );

  return (
    <>
      <PageTitle title={title} />
      <Tabs path={path} tabs={tabs} current={group} />
      {data.length > 0 ? (
        <ManagerBookingsTable rows={data} />
      ) : (
        <Notice title="Nothing in this list">Bookings move here as their status changes.</Notice>
      )}
      <Pagination path={path} query={query} meta={meta} />
    </>
  );
}
