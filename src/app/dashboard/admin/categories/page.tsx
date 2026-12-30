import type { Metadata } from "next";
import Link from "next/link";
import { FoodImage } from "@/components/food-image";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { ActionButton } from "@/features/dashboard/action-button";
import { DataTable, type Column } from "@/features/dashboard/data-table";
import { PageTitle } from "@/features/dashboard/page-title";
import type { Category } from "@/features/packages/types";
import { request } from "@/lib/http";

export const metadata: Metadata = { title: "Categories" };

const columns: Column<Category>[] = [
  {
    label: "Category",
    cell: (row) => (
      <div className="flex items-center gap-4 text-left">
        <div className="relative h-14 w-19 shrink-0 overflow-hidden rounded-lg bg-muted">
          <FoodImage src={row.image} sizes="76px" />
        </div>
        <p className="font-semibold">{row.name}</p>
      </div>
    ),
  },
  { label: "Description", cell: (row) => <p className="max-w-md">{row.description}</p> },
  { label: "Packages on sale", cell: (row) => row.packageCount },
  {
    label: "Manage",
    cell: (row) => (
      <div className="flex gap-2">
        <Link
          href={`/dashboard/admin/categories/${row._id}/edit`}
          aria-label={`Edit ${row.name}`}
          className={buttonVariants({ variant: "outline" })}
        >
          Edit
        </Link>
        <ActionButton
          path={`/api/admin/categories/${row._id}`}
          method="DELETE"
          variant="destructive"
          title={`Delete ${row.name}?`}
          description="This works only when no package uses the category. You cannot undo it."
          confirmLabel="Delete category"
          successText="The category was deleted."
        >
          Delete
        </ActionButton>
      </div>
    ),
  },
];

export default async function AdminCategories() {
  await requireRole("admin");
  const categories = await request<Category[]>("/api/categories");

  return (
    <>
      <PageTitle title="Categories">
        <Link href="/dashboard/admin/categories/new" className={buttonVariants()}>
          Add a category
        </Link>
      </PageTitle>
      {categories.length > 0 ? (
        <DataTable caption="Categories" columns={columns} rows={categories} />
      ) : (
        <Notice title="No categories yet">Managers need one before they can add a package.</Notice>
      )}
    </>
  );
}
