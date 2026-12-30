import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryForm } from "@/features/admin/category-form";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import type { Category } from "@/features/packages/types";
import { request } from "@/lib/http";

export const metadata: Metadata = { title: "Edit category" };

export default async function EditCategory({
  params,
}: PageProps<"/dashboard/admin/categories/[id]/edit">) {
  await requireRole("admin");
  const { id } = await params;
  const categories = await request<Category[]>("/api/categories");
  const category = categories.find(({ _id }) => _id === id);
  if (!category) notFound();

  return (
    <>
      <PageTitle title={`Edit ${category.name}`} />
      <CategoryForm category={category} />
    </>
  );
}
