import type { Metadata } from "next";
import { Pagination } from "@/components/pagination";
import { requireRole } from "@/features/auth/session";
import { PaymentsTable } from "@/features/bookings/payments-table";
import type { Payment } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { pickQuery, withQuery } from "@/lib/query";
import { serverApiPage } from "@/lib/server-api";

export const metadata: Metadata = { title: "Payment history" };

export default async function CustomerPayments({
  searchParams,
}: PageProps<"/dashboard/customer/payments">) {
  await requireRole("customer");
  const query = pickQuery(await searchParams, ["page"]);
  const { data, meta } = await serverApiPage<Payment>(withQuery("/api/payments", query));

  return (
    <>
      <PageTitle title="Payment history" />
      <PaymentsTable rows={data} />
      <Pagination path="/dashboard/customer/payments" query={query} meta={meta} />
    </>
  );
}
