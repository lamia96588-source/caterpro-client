import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { ActionButton } from "@/features/dashboard/action-button";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import { AvailabilityButton } from "@/features/manager/availability-button";
import { SaleStatus } from "@/features/manager/sale-status";
import type { ManagerPackage } from "@/features/manager/types";
import { Gallery } from "@/features/packages/gallery";
import { MenuList } from "@/features/packages/menu-list";
import { formatBdt } from "@/lib/format";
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
      <Stats
        items={[
          { label: "Per person", value: formatBdt(item.pricePerPerson) },
          { label: "Minimum guests", value: item.minGuests },
          { label: "Menu items", value: item.menu.length },
          { label: "Bookings", value: item.bookingCount },
        ]}
      />
      <div className="mt-8 grid items-start gap-8 xl:grid-cols-[1fr_1.4fr]">
        <div>
          <Gallery images={item.images} name={item.name} />
          <div className="mt-5 flex items-center gap-3">
            <SaleStatus {...item} />
            <span className="text-muted-foreground">{item.category.name}</span>
          </div>
          <p className="mt-4">{item.description}</p>
          {item.extras.length > 0 && (
            <ul className="mt-4 list-disc pl-5 text-muted-foreground">
              {item.extras.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </div>
        <section>
          <h2 className="mb-4 text-xl">Menu</h2>
          <MenuList items={item.menu} />
        </section>
      </div>
    </>
  );
}
