import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { ActionButton } from "@/features/dashboard/action-button";
import { PageTitle } from "@/features/dashboard/page-title";
import { AvailabilityButton } from "@/features/manager/availability-button";
import { PackageOverview } from "@/features/manager/package-overview";
import type { ManagerPackage } from "@/features/manager/types";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Package" };

export default async function ManagerPackagePage({
  params,
}: PageProps<"/dashboard/manager/packages/[id]">) {
  await requireRole("manager");
  const path = `/api/manager/packages/${encodeURIComponent((await params).id)}`;
  const item = await serverApi<ManagerPackage>(path);

  return (
    <>
      <PageTitle title={item.name}>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/dashboard/manager/packages/${item._id}/edit`}
            className={buttonVariants()}
          >
            Edit
          </Link>
          <AvailabilityButton id={item._id} isAvailable={item.isAvailable} />
          <ActionButton
            path={path}
            method="DELETE"
            variant="destructive"
            title="Delete this package?"
            description={
              item.bookingCount > 0
                ? `Customers will no longer see it. Its ${item.bookingCount} existing bookings keep their menu and price.`
                : "Customers will no longer see it. You cannot undo this."
            }
            confirmLabel="Delete package"
            successText="The package was deleted."
            redirectTo="/dashboard/manager/packages"
          >
            Delete
          </ActionButton>
        </div>
      </PageTitle>
      <PackageOverview item={item} />
    </>
  );
}
