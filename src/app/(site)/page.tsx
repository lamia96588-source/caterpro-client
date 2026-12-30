import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Categories, CategoriesSkeleton } from "@/features/home/categories";
import {
  FeaturedPackages,
  FeaturedPackagesSkeleton,
} from "@/features/home/featured-packages";
import { Hero } from "@/features/home/hero";
import { HowItWorks } from "@/features/home/how-it-works";
import { Testimonials } from "@/features/home/testimonials";
import { WhyCaterPro } from "@/features/home/why-caterpro";
import { PartnerBanner } from "@/features/site/partner-banner";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-3xl sm:text-4xl">Featured catering packages</h2>
          <Link href="/packages" className={buttonVariants({ variant: "outline" })}>
            See all packages
          </Link>
        </div>
        <Suspense fallback={<FeaturedPackagesSkeleton />}>
          <FeaturedPackages />
        </Suspense>
      </section>

      <HowItWorks />

      <section className="mx-auto w-full max-w-7xl px-5 pt-20 sm:px-8">
        <h2 className="mb-10 text-3xl sm:text-4xl">Popular catering categories</h2>
        <Suspense fallback={<CategoriesSkeleton />}>
          <Categories />
        </Suspense>
      </section>

      <WhyCaterPro />
      <Suspense>
        <Testimonials />
      </Suspense>
      <PartnerBanner />
    </>
  );
}
