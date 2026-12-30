import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { formatBdt } from "@/lib/format";
import type { PackageSummary } from "./types";

export function PackageCard({ item }: { item: PackageSummary }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg hover:shadow-primary/10">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-104 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted-foreground">{item.category.name}</p>
        <h3 className="mt-1 text-xl">{item.name}</h3>
        <p className="mt-2 line-clamp-2 text-muted-foreground">{item.summary}</p>
        <dl className="mt-auto flex justify-between gap-4 pt-5">
          <div>
            <dt className="text-sm text-muted-foreground">Per person</dt>
            <dd className="font-heading text-lg font-semibold">{formatBdt(item.pricePerPerson)}</dd>
          </div>
          <div className="text-right">
            <dt className="text-sm text-muted-foreground">Minimum</dt>
            <dd className="font-heading text-lg font-semibold">{item.minGuests} guests</dd>
          </div>
        </dl>
        <Link
          href={`/packages/${item._id}`}
          aria-label={`View details of ${item.name}`}
          className={buttonVariants({ variant: "outline", className: "mt-5 w-full" })}
        >
          View details
        </Link>
      </div>
    </article>
  );
}

export function PackageCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border bg-card">
      <div className="aspect-4/3 bg-muted" />
      <div className="grid gap-3 p-5">
        <div className="h-4 w-1/3 rounded bg-muted" />
        <div className="h-6 w-2/3 rounded bg-muted" />
        <div className="h-12 rounded bg-muted" />
        <div className="mt-4 h-12 rounded bg-muted" />
        <div className="h-10 rounded bg-muted" />
      </div>
    </div>
  );
}
