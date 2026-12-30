import type { Metadata } from "next";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { AddManagerForm } from "@/features/admin/add-manager-form";
import type { ManagerUser } from "@/features/admin/types";
import { UserFilters } from "@/features/admin/user-filters";
import { ManagersTable } from "@/features/admin/users-table";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Catering managers" };

const PATH = "/dashboard/admin/managers";

export default async function AdminManagers({ searchParams }: PageProps<"/dashboard/admin/managers">) {
  await requireRole("admin");
  const query = pickQuery(await searchParams, ["search", "status", "page"]);
  const { data, meta } = await serverApiPage<ManagerUser>(
    withQuery("/api/admin/users", { ...query, role: "manager" }),
  );

  return (
    <>
      <PageTitle title="Catering managers" />
      <section className="mb-6 rounded-xl border bg-card p-5">
        <AddManagerForm />
      </section>
      <UserFilters query={query} />
      <p role="status" className="mt-7 mb-4 text-muted-foreground">
        {meta.total} {meta.total === 1 ? "account" : "accounts"} found
      </p>
      {data.length > 0 ? (
        <ManagersTable rows={data} />
      ) : (
        <Notice title="No accounts match">Try another name, or clear the filters.</Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
