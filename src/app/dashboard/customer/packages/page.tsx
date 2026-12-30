import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { PackageExplorer } from "@/features/packages/package-explorer";

export const metadata: Metadata = { title: "Explore packages" };

export default async function CustomerPackages({
  searchParams,
}: PageProps<"/dashboard/customer/packages">) {
  await requireRole("customer");
  return (
    <>
      <PageTitle title="Explore packages" />
      <PackageExplorer path="/dashboard/customer/packages" searchParams={searchParams} />
    </>
  );
}
