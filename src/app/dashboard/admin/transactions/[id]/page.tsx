import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireRole } from "@/features/auth/session";
import { PaymentBadge } from "@/features/bookings/status-badge";
import type { Payment } from "@/features/bookings/types";
import { PageTitle } from "@/features/dashboard/page-title";
import { formatBdt, formatDateTime } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Transaction" };

export default async function AdminTransactionPage({
  params,
}: PageProps<"/dashboard/admin/transactions/[id]">) {
  await requireRole("admin");
  const id = encodeURIComponent((await params).id);
  const payment = await serverApi<Payment>(`/api/admin/transactions/${id}`);
  const { customer, business } = payment;

  const rows = [
    ["Transaction ID", payment.transactionId],
    ["Status", <PaymentBadge key="status" status={payment.status} />],
    ["Payment method", payment.method ?? "Not chosen"],
    ["Started", formatDateTime(payment.createdAt)],
    ["Paid", payment.paidAt ? formatDateTime(payment.paidAt) : "Not paid"],
    ["Booking", payment.bookingCode],
    ["Package", payment.packageName],
    ["Customer", customer ? `${customer.name}, ${customer.email}` : "Deleted account"],
    ["Caterer", business ? `${business.name}, ${business.phone}` : "No business name"],
  ] as const;

  return (
    <>
      <PageTitle title="Transaction">
        <Link
          href={`/dashboard/admin/bookings/${payment.bookingId}`}
          className={buttonVariants({ variant: "outline" })}
        >
          View booking
        </Link>
      </PageTitle>
      <section className="max-w-3xl rounded-xl border bg-card p-5 sm:p-6">
        <p className="font-heading text-3xl font-semibold">{formatBdt(payment.amount)}</p>
        <dl className="mt-6 grid gap-5 border-t pt-6 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 font-medium break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
