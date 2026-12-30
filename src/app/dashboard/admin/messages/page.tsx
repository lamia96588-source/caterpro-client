import type { Metadata } from "next";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { buttonVariants } from "@/components/ui/button";
import type { Message } from "@/features/admin/types";
import { requireRole } from "@/features/auth/session";
import { ActionButton } from "@/features/dashboard/action-button";
import { PageTitle } from "@/features/dashboard/page-title";
import { currentTab, Tabs } from "@/features/dashboard/tabs";
import { formatDateTime } from "@/lib/format";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Messages" };

const PATH = "/dashboard/admin/messages";

const tabs = [
  ["open", "Open"],
  ["handled", "Handled"],
] as const;

const topics: Record<Message["topic"], string> = {
  booking: "Booking problem or question",
  partner: "Wants to become a partner",
  payment: "Payment",
  other: "Something else",
};

export default async function AdminMessages({
  searchParams,
}: PageProps<"/dashboard/admin/messages">) {
  await requireRole("admin");
  const query = pickQuery(await searchParams, ["group", "page"]);
  const group = currentTab(tabs, query.group);
  const { data, meta } = await serverApiPage<Message>(withQuery("/api/admin/messages", query));

  return (
    <>
      <PageTitle title="Messages" />
      <Tabs path={PATH} tabs={tabs} current={group} />
      {data.length === 0 && (
        <Notice title="No messages here">
          Questions and booking problems sent from the contact page appear here.
        </Notice>
      )}
      <ul className="grid gap-5">
        {data.map((item) => (
          <li key={item._id} className="rounded-xl border bg-card p-5 sm:p-6">
            <h2 className="text-lg">{topics[item.topic]}</h2>
            <p className="mt-1 text-sm break-words text-muted-foreground">
              {item.name}, {item.email}, {formatDateTime(item.createdAt)}
            </p>
            <p className="mt-4 max-w-3xl break-words whitespace-pre-line">{item.message}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${item.email}`} className={buttonVariants({ variant: "outline" })}>
                Reply by email
              </a>
              <ActionButton
                path={`/api/admin/messages/${item._id}`}
                method="PATCH"
                body={{ isHandled: !item.isHandled }}
                variant="outline"
                title={item.isHandled ? "Open this message again?" : "Mark this message as handled?"}
                description={
                  item.isHandled
                    ? "It moves back to the open messages."
                    : "It moves to the handled messages. You can open it again."
                }
                confirmLabel={item.isHandled ? "Open again" : "Mark as handled"}
                successText={item.isHandled ? "The message is open." : "The message is handled."}
              >
                {item.isHandled ? "Open again" : "Mark as handled"}
              </ActionButton>
            </div>
          </li>
        ))}
      </ul>
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
