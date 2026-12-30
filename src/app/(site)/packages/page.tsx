import type { Metadata } from "next";
import { Suspense } from "react";
import {
  PackageExplorer,
  PackageExplorerSkeleton,
} from "@/features/packages/package-explorer";

export const metadata: Metadata = {
  title: "Catering packages",
  description: "Compare catering packages by menu, price per person and minimum guests.",
};

export default function PackagesPage({ searchParams }: PageProps<"/packages">) {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <h1 className="text-4xl sm:text-5xl">Catering packages</h1>
      <p className="mt-4 mb-9 max-w-2xl text-lg text-muted-foreground">
        Every price is fixed per person and covers the full menu you see.
      </p>
      <Suspense fallback={<PackageExplorerSkeleton />}>
        <PackageExplorer path="/packages" searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
