import { Check, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FoodImage } from "@/components/food-image";
import { buttonVariants } from "@/components/ui/button";
import { getUser } from "@/features/auth/session";
import { Gallery } from "@/features/packages/gallery";
import { loadPackage } from "@/features/packages/load-package";
import { MenuList } from "@/features/packages/menu-list";
import { PackageReviews } from "@/features/reviews/package-reviews";
import { formatBdt } from "@/lib/format";

type Props = Pick<PageProps<"/packages/[id]">, "params">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, summary } = await loadPackage((await params).id);
  return { title: name, description: summary };
}

async function BookButton({ id }: { id: string }) {
  const user = await getUser();
  if (user && user.role !== "customer") {
    return <p className="text-sm text-muted-foreground">Only customer accounts can book.</p>;
  }
  return (
    <Link
      href={`/packages/${id}/book`}
      className={buttonVariants({ size: "lg", className: "w-full" })}
    >
      Book this package
    </Link>
  );
}

async function Details({ params }: Props) {
  const item = await loadPackage((await params).id);
  const { business } = item;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
      <div className="grid content-start gap-12">
        <Gallery images={item.images} name={item.name} />
        <section>
          <h2 className="mb-5 text-2xl">What your guests will eat</h2>
          <MenuList items={item.menu} />
        </section>
        {item.extras.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl">Also included</h2>
            <ul className="grid gap-3">
              {item.extras.map((line) => (
                <li key={line} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2 className="mb-4 text-2xl">Reviews</h2>
          <Suspense fallback={<div className="h-24 animate-pulse rounded-lg bg-muted" />}>
            <PackageReviews packageId={item._id} />
          </Suspense>
        </section>
      </div>

      <div className="order-first lg:order-none">
        <div className="lg:sticky lg:top-26">
          <p className="text-muted-foreground">{item.category.name}</p>
          <h1 className="mt-1 text-4xl">{item.name}</h1>
          <p className="mt-4 text-muted-foreground">{item.description}</p>
          <div className="mt-7 rounded-xl border bg-card p-6">
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-muted-foreground">Price per person</dt>
                <dd className="font-heading text-2xl font-semibold">
                  {formatBdt(item.pricePerPerson)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Minimum guests</dt>
                <dd className="font-heading text-2xl font-semibold">{item.minGuests}</dd>
              </div>
            </dl>
            <p className="my-5 text-sm text-muted-foreground">
              You pay the full amount after the event, not when you book.
            </p>
            <Suspense fallback={<div className="h-12 animate-pulse rounded-lg bg-muted" />}>
              <BookButton id={item._id} />
            </Suspense>
          </div>
          {business && (
            <section className="mt-7 flex gap-4">
              <div className="relative size-18 shrink-0 overflow-hidden rounded-lg bg-muted">
                <FoodImage src={business.image} sizes="72px" />
              </div>
              <div>
                <h2 className="text-lg">{business.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{business.description}</p>
                <p className="mt-3 flex items-center gap-2 text-sm">
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  {business.phone}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {business.address}
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PackagePage({ params }: PageProps<"/packages/[id]">) {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8">
      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading package"
            className="grid animate-pulse gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14"
          >
            <div className="aspect-4/3 rounded-xl bg-muted" />
            <div className="h-96 rounded-xl bg-muted" />
          </div>
        }
      >
        <Details params={params} />
      </Suspense>
    </div>
  );
}
