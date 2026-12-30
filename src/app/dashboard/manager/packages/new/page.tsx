import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { PackageForm } from "@/features/manager/package-form";
import type { Category } from "@/features/packages/types";
import type { Account } from "@/features/profile/types";
import { request } from "@/lib/http";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Add a package" };

export default async function NewPackage() {
  await requireRole("manager");
  const [categories, account] = await Promise.all([
    request<Category[]>("/api/categories"),
    serverApi<Account>("/api/account"),
  ]);

  return (
    <>
      <PageTitle title="Add a package" />
      {account.business ? (
        <PackageForm categories={categories} />
      ) : (
        <div className="grid justify-items-center gap-5">
          <div className="w-full">
            <Notice title="Add your business first">
              Customers see who cooks their food, so fill in your business details before you
              publish a package.
            </Notice>
          </div>
          <Link href="/dashboard/manager/profile" className={buttonVariants()}>
            Go to profile
          </Link>
        </div>
      )}
    </>
  );
}
