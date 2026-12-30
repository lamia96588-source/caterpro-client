import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { ActionButton } from "@/features/dashboard/action-button";
import { PageTitle } from "@/features/dashboard/page-title";
import { PackageOverview } from "@/features/manager/package-overview";
import type { ManagerPackage } from "@/features/manager/types";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Package" };

export default async function AdminPackagePage({
  params,
}: PageProps<"/dashboard/admin/packages/[id]">) {
  await requireRole("admin");
  const path = `/api/admin/packages/${encodeURIComponent((await params).id)}`;
  const item = await serverApi<ManagerPackage>(path);
  const { isHidden, isFeatured } = item;

  return (
    <>
      <PageTitle title={item.name}>
        <div className="flex flex-wrap gap-3">
          <Link href={`/dashboard/admin/packages/${item._id}/edit`} className={buttonVariants()}>
            Edit
          </Link>
          <ActionButton
            path={`${path}/visibility`}
            method="PATCH"
            body={{ isHidden: !isHidden }}
            variant="outline"
            title={isHidden ? "Show this package?" : "Hide this package?"}
            description={
              isHidden
                ? "Customers can see it again if the manager has it on sale."
                : "Customers can no longer see or book it. The manager cannot undo this."
            }
            confirmLabel={isHidden ? "Show package" : "Hide package"}
            successText={isHidden ? "The package is visible." : "The package is hidden."}
          >
            {isHidden ? "Show" : "Hide"}
          </ActionButton>
          <ActionButton
            path={`${path}/featured`}
            method="PATCH"
            body={{ isFeatured: !isFeatured }}
            variant="outline"
            title={isFeatured ? "Stop featuring this package?" : "Feature this package?"}
            description={
              isFeatured
                ? "It leaves the home page and stays in the package list."
                : "It appears on the home page. The newest six featured packages are shown."
            }
            confirmLabel={isFeatured ? "Stop featuring" : "Feature package"}
            successText={isFeatured ? "The package is not featured." : "The package is featured."}
          >
            {isFeatured ? "Stop featuring" : "Feature"}
          </ActionButton>
          <ActionButton
            path={path}
            method="DELETE"
            variant="destructive"
            title="Remove this package?"
            description="It leaves the site and the manager's list, and you cannot undo this. Existing bookings keep their menu and price."
            confirmLabel="Remove package"
            successText="The package was removed."
            redirectTo="/dashboard/admin/packages"
          >
            Remove
          </ActionButton>
        </div>
      </PageTitle>
      <p className="-mt-3 mb-6">
        By{" "}
        <Link
          href={`/dashboard/admin/managers/${item.managerId}`}
          className="font-semibold underline underline-offset-4"
        >
          {item.business?.name ?? "a manager without a business name"}
        </Link>
      </p>
      <PackageOverview item={item} />
    </>
  );
}
