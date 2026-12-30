import type { Metadata } from "next";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import type { User } from "@/features/admin/types";
import { UserFilters } from "@/features/admin/user-filters";
import { CustomersTable } from "@/features/admin/users-table";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Customers" };

const PATH = "/dashboard/admin/customers";

export default async function AdminCustomers({ searchParams }: PageProps<"/dashboard/admin/customers">) {
  await requireRole("admin");
  const query = pickQuery(await searchParams, ["search", "status", "page"]);
  const { data, meta } = await serverApiPage<User>(
    withQuery("/api/admin/users", { ...query, role: "customer" }),
  );

  return (
    <>
      <PageTitle title="Customers" />
      <UserFilters query={query} />
      <p role="status" className="mt-7 mb-4 text-muted-foreground">
        {meta.total} {meta.total === 1 ? "account" : "accounts"} found
      </p>
      {data.length > 0 ? (
        <CustomersTable rows={data} />
      ) : (
        <Notice title="No accounts match">Try another name, or clear the filters.</Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
