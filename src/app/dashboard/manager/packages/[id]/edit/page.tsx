import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { PackageForm } from "@/features/manager/package-form";
import type { ManagerPackage } from "@/features/manager/types";
import type { Category } from "@/features/packages/types";
import { request } from "@/lib/http";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Edit package" };

export default async function EditPackage({
  params,
}: PageProps<"/dashboard/manager/packages/[id]/edit">) {
  await requireRole("manager");
  const id = encodeURIComponent((await params).id);
  const [categories, item] = await Promise.all([
    request<Category[]>("/api/categories"),
    serverApi<ManagerPackage>(`/api/manager/packages/${id}`),
  ]);

  return (
    <>
      <PageTitle title={`Edit ${item.name}`} />
      <PackageForm categories={categories} item={item} />
    </>
  );
}
