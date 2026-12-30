import type { Metadata } from "next";
import { CategoryForm } from "@/features/admin/category-form";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";

export const metadata: Metadata = { title: "Add a category" };

export default async function NewCategory() {
  await requireRole("admin");
  return (
    <>
      <PageTitle title="Add a category" />
      <CategoryForm />
    </>
  );
}
