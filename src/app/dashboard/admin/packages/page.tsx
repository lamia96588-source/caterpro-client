import type { Metadata } from "next";
import { Field } from "@/components/form/field";
import { FilterForm } from "@/components/form/filter-form";
import { SelectField } from "@/components/form/select-field";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { AdminPackagesTable } from "@/features/admin/packages-table";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import type { ManagerPackageSummary } from "@/features/manager/types";
import type { Category } from "@/features/packages/types";
import { request } from "@/lib/http";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "All packages" };

const PATH = "/dashboard/admin/packages";

export default async function AdminPackages({ searchParams }: PageProps<"/dashboard/admin/packages">) {
  await requireRole("admin");
  const query = pickQuery(await searchParams, ["search", "category", "visibility", "manager", "page"]);
  const [{ data, meta }, categories] = await Promise.all([
    serverApiPage<ManagerPackageSummary>(withQuery("/api/admin/packages", query)),
    request<Category[]>("/api/categories"),
  ]);

  return (
    <>
      <PageTitle title="All packages" />
      <FilterForm label="Filter packages" query={query} className="lg:grid-cols-[1.6fr_1fr_1fr]">
        <Field
          label="Package name"
          name="search"
          type="search"
          maxLength={80}
          defaultValue={query.search}
        />
        <SelectField label="Category" name="category" defaultValue={query.category ?? ""}>
          <option value="">All categories</option>
          {categories.map(({ slug, name }) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </SelectField>
        <SelectField label="Visibility" name="visibility" defaultValue={query.visibility ?? ""}>
          <option value="">All packages</option>
          <option value="public">Visible to customers</option>
          <option value="hidden">Hidden by admin</option>
          <option value="off-sale">Off sale</option>
        </SelectField>
        {query.manager && <input type="hidden" name="manager" defaultValue={query.manager} />}
      </FilterForm>
      <p role="status" className="mt-7 mb-4 text-muted-foreground">
        {meta.total} {meta.total === 1 ? "package" : "packages"} found
      </p>
      {data.length > 0 ? (
        <AdminPackagesTable rows={data} />
      ) : (
        <Notice title="No packages match">Try another name, or clear the filters.</Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
