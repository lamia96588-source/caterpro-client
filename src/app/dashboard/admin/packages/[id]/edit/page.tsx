import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { PackageForm } from "@/features/manager/package-form";
import type { ManagerPackage } from "@/features/manager/types";
import type { Category } from "@/features/packages/types";
import { request } from "@/lib/http";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Edit package" };

export default async function AdminEditPackage({
  params,
}: PageProps<"/dashboard/admin/packages/[id]/edit">) {
  await requireRole("admin");
  const id = encodeURIComponent((await params).id);
  const [categories, item] = await Promise.all([
    request<Category[]>("/api/categories"),
    serverApi<ManagerPackage>(`/api/admin/packages/${id}`),
  ]);

  return (
    <>
      <PageTitle title={`Edit ${item.name}`} />
      <PackageForm area="admin" categories={categories} item={item} />
    </>
  );
}
