import { Stats } from "@/features/dashboard/stats";
import { Gallery } from "@/features/packages/gallery";
import { MenuList } from "@/features/packages/menu-list";
import { formatBdt } from "@/lib/format";
import { SaleStatus } from "./sale-status";
import type { ManagerPackage } from "./types";

/** The whole package as its manager and the admin see it. */
export function PackageOverview({ item }: { item: ManagerPackage }) {
  return (
    <>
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
