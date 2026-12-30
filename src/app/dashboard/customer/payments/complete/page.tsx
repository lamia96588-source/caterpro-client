import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/features/auth/session";
import { PaymentResult } from "@/features/payments/payment-result";

export const metadata: Metadata = { title: "Payment" };

/** Stripe sends the customer here after the payment page. */
export default async function PaymentComplete({
  searchParams,
}: PageProps<"/dashboard/customer/payments/complete">) {
  await requireRole("customer");
  const sessionId = (await searchParams).session_id;
  if (typeof sessionId !== "string") notFound();

  return (
    <section className="max-w-2xl rounded-xl border bg-card p-6 sm:p-9">
      <PaymentResult sessionId={sessionId} />
    </section>
  );
}
