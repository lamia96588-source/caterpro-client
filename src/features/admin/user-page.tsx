import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Notice } from "@/components/notice";
import { AdminBookingsTable } from "@/features/bookings/bookings-table";
import type { BookingSummary } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import type { ManagerPackageSummary } from "@/features/manager/types";
import { formatBdt, formatDate } from "@/lib/format";
import { serverApi, serverApiPage } from "@/lib/server-api";
import { AccountStatus } from "./account-status";
import { AdminPackagesTable } from "./packages-table";
import type { UserDetails } from "./types";
import { RoleButtons, StatusButton } from "./user-actions";

function Facts({ title, rows }: { title: string; rows: [label: string, value: ReactNode][] }) {
  return (
    <section className="rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="mb-5 text-xl">{title}</h2>
      <dl className="grid gap-5 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 font-medium break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ListTitle({ title, href }: { title: string; href: string }) {
  return (
    <div className="mt-10 mb-4 flex items-center justify-between gap-4">
      <h2 className="text-xl">{title}</h2>
      <Link href={href} className="font-semibold underline underline-offset-4">
        See all
      </Link>
    </div>
  );
}

/** One person, with their bookings, and their packages if they are a manager. */
export async function UserPage({ id, role }: { id: string; role: "customer" | "manager" }) {
  const safeId = encodeURIComponent(id);
  const isManager = role === "manager";
  const [user, bookings, packages] = await Promise.all([
    serverApi<UserDetails>(`/api/admin/users/${safeId}`),
    serverApiPage<BookingSummary>(`/api/admin/bookings?${role}=${safeId}&limit=5`),
    isManager
      ? serverApiPage<ManagerPackageSummary>(`/api/admin/packages?manager=${safeId}&limit=5`)
      : null,
  ]);
  if (user.role !== role) notFound();

  return (
    <>
      <PageTitle title={user.name}>
        <div className="flex flex-wrap gap-3">
          {!isManager && <RoleButtons user={user} />}
          <StatusButton user={user} />
        </div>
      </PageTitle>
      <Stats
        items={[
          { label: isManager ? "Bookings received" : "Bookings made", value: user.bookingCount },
          { label: "Completed events", value: user.completed },
          { label: isManager ? "Revenue received" : "Amount paid", value: formatBdt(user.paidAmount) },
          { label: "Awaiting payment", value: formatBdt(user.awaitingAmount) },
        ]}
      />
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
        <Facts
          title="Account"
          rows={[
            ["Email", user.email],
            ["Phone", user.phone || "Not added"],
            ["Address", user.address || "Not added"],
            ["Joined", formatDate(user.createdAt)],
            ["Account", <AccountStatus key="status" status={user.status} />],
          ]}
        />
        {isManager &&
          (user.business ? (
            <Facts
              title="Business"
              rows={[
                ["Name", user.business.name],
                ["Phone", user.business.phone],
                ["Address", user.business.address],
                ["Description", user.business.description],
              ]}
            />
          ) : (
            <Notice title="No business details yet">
              This manager has to add them before publishing a package.
            </Notice>
          ))}
      </div>
      {packages && (
        <>
          <ListTitle title="Packages" href={`/dashboard/admin/packages?manager=${safeId}`} />
          {packages.data.length > 0 ? (
            <AdminPackagesTable rows={packages.data} />
          ) : (
            <Notice title="No packages yet">Packages this manager adds appear here.</Notice>
          )}
        </>
      )}
      <ListTitle title="Bookings" href={`/dashboard/admin/bookings?${role}=${safeId}`} />
      {bookings.data.length > 0 ? (
        <AdminBookingsTable rows={bookings.data} />
      ) : (
        <Notice title="No bookings yet">Bookings of this account appear here.</Notice>
      )}
    </>
  );
}
