import { cn } from "cn";
import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { MarkAsRead } from "@/features/notifications/mark-as-read";
import type { Notification } from "@/features/notifications/types";
import { formatDateTime } from "@/lib/format";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Notifications" };

export default async function Notifications({ searchParams }: PageProps<"/dashboard/notifications">) {
  const { role } = await requireRole("customer", "manager");
  const query = pickQuery(await searchParams, ["page"]);
  const { data, meta } = await serverApiPage<Notification>(withQuery("/api/notifications", query));

  return (
    <>
      <PageTitle title="Notifications" />
      {data.length > 0 ? (
        <ul className="divide-y overflow-hidden rounded-xl border bg-card">
          {data.map((item) => (
            <li key={item._id}>
              <Link
                href={`/dashboard/${role}/bookings/${item.bookingId}`}
                className={cn(
                  "grid gap-x-6 gap-y-1 px-5 py-4 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:grid-cols-[1fr_auto]",
                  !item.readAt && "bg-accent",
                )}
              >
                <span className="font-semibold">
                  {item.title}
                  {!item.readAt && <span className="sr-only"> (new)</span>}
                </span>
                <time dateTime={item.createdAt} className="text-sm text-muted-foreground max-sm:order-last">
                  {formatDateTime(item.createdAt)}
                </time>
                <span className="break-words text-muted-foreground sm:col-span-2">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Notice title="No notifications yet">News about your bookings and payments will show up here.</Notice>
      )}
      <Pagination path="/dashboard/notifications" query={query} meta={meta} />
      <MarkAsRead />
    </>
  );
}
