import type { Metadata } from "next";
import Link from "next/link";
import { Field } from "@/components/form/field";
import { FilterForm } from "@/components/form/filter-form";
import { SelectField } from "@/components/form/select-field";
import { Notice } from "@/components/notice";
import { Pagination } from "@/components/pagination";
import { TransactionsTable } from "@/features/admin/transactions-table";
import type { PlatformSummary } from "@/features/admin/types";
import { requireRole } from "@/features/auth/session";
import type { Payment } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { Stats } from "@/features/dashboard/stats";
import { formatBdt } from "@/lib/format";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApi, serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Transactions" };

const PATH = "/dashboard/admin/transactions";

export default async function AdminTransactions({
  searchParams,
}: PageProps<"/dashboard/admin/transactions">) {
  await requireRole("admin");
  const query = pickQuery(await searchParams, ["search", "group", "page"]);
  const [{ totals }, { data, meta }] = await Promise.all([
    serverApi<PlatformSummary>("/api/admin/summary"),
    serverApiPage<Payment>(withQuery("/api/admin/transactions", query)),
  ]);

  return (
    <>
      <PageTitle title="Transactions" />
      <Stats
        items={[
          { label: "Total revenue received", value: formatBdt(totals.revenue) },
          { label: "Successful transactions", value: totals.transactions },
          { label: "Pending payments", value: formatBdt(totals.awaitingAmount) },
          { label: "Events awaiting payment", value: totals.awaitingPayment },
        ]}
      />
      {totals.awaitingPayment > 0 && (
        <p className="mt-4 mb-7">
          <Link
            href="/dashboard/admin/bookings?group=unpaid"
            className="font-semibold underline underline-offset-4"
          >
            See completed bookings awaiting payment
          </Link>
        </p>
      )}
      <div className="mt-7">
        <FilterForm label="Filter transactions" query={query} className="lg:grid-cols-[2fr_1fr]">
          <Field
            label="Transaction ID or booking code"
            name="search"
            type="search"
            maxLength={80}
            defaultValue={query.search}
          />
          <SelectField label="Status" name="group" defaultValue={query.group ?? ""}>
            <option value="">All transactions</option>
            <option value="paid">Successful</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </SelectField>
        </FilterForm>
      </div>
      <p role="status" className="mt-7 mb-4 text-muted-foreground">
        {meta.total} {meta.total === 1 ? "transaction" : "transactions"} found
      </p>
      {data.length > 0 ? (
        <TransactionsTable rows={data} />
      ) : (
        <Notice title="No transactions here">
          A transaction appears when a customer pays for a completed event.
        </Notice>
      )}
      <Pagination path={PATH} query={query} meta={meta} />
    </>
  );
}
