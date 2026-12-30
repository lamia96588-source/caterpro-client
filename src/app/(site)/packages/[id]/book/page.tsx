import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FoodImage } from "@/components/food-image";
import { requireRole } from "@/features/auth/session";
import { BookingForm } from "@/features/bookings/booking-form";
import { PageSkeleton } from "@/features/dashboard/page-skeleton";
import { loadPackage } from "@/features/packages/load-package";
import { dhakaDay, formatBdt } from "@/lib/format";

export const metadata: Metadata = { title: "Book a package" };

type Props = Pick<PageProps<"/packages/[id]/book">, "params">;

async function BookingRequest({ params }: Props) {
  const user = await requireRole("customer");
  const item = await loadPackage((await params).id);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
      <div>
        <h1 className="text-4xl">Book this package</h1>
        <div className="relative mt-7 aspect-4/3 overflow-hidden rounded-xl bg-muted">
          <FoodImage src={item.images[0]} sizes="(min-width: 1024px) 35vw, 100vw" />
        </div>
        <h2 className="mt-5 text-2xl">{item.name}</h2>
        <p className="mt-1 text-muted-foreground">
          {formatBdt(item.pricePerPerson)} per person, {item.menu.length} menu items
        </p>
        <Link
          href={`/packages/${item._id}`}
          className="mt-3 inline-block font-semibold underline underline-offset-4"
        >
          See the full menu
        </Link>
      </div>
      <div className="rounded-xl border bg-card p-6 sm:p-9">
        <BookingForm
          packageId={item._id}
          pricePerPerson={item.pricePerPerson}
          minGuests={item.minGuests}
          firstDay={dhakaDay(1)}
          lastDay={dhakaDay(365)}
          phone={user.phone ?? ""}
        />
      </div>
    </div>
  );
}

export default function BookPage({ params }: PageProps<"/packages/[id]/book">) {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8">
      <Suspense fallback={<PageSkeleton />}>
        <BookingRequest params={params} />
      </Suspense>
    </div>
  );
}
