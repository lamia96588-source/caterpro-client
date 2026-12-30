"use client";

import { CircleCheck, Clock, LoaderCircle, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Payment } from "@/features/bookings/types";
import { api } from "@/lib/api";
import { formatBdt } from "@/lib/format";
import { ApiError } from "@/lib/http";

type Result = { payment: Payment } | { error: string };

const check = (sessionId: string): Promise<Result> =>
  api<Payment>("/api/payments/confirm", { method: "POST", body: { sessionId } }).then(
    (payment) => ({ payment }),
    (error) => ({
      error: error instanceof ApiError ? error.message : "Something went wrong. Please try again.",
    }),
  );

/** Asks the API, which asks Stripe. Coming back to this page proves nothing by itself. */
export function PaymentResult({ sessionId }: { sessionId: string }) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let isCurrent = true;
    check(sessionId).then((next) => isCurrent && setResult(next));
    return () => {
      isCurrent = false;
    };
  }, [sessionId]);

  async function checkAgain() {
    setResult(null);
    setResult(await check(sessionId));
  }

  if (!result) {
    return (
      <div role="status" className="flex items-center gap-4">
        <LoaderCircle className="size-7 animate-spin text-primary" aria-hidden="true" />
        <p className="text-lg">Checking your payment with Stripe</p>
      </div>
    );
  }

  if ("error" in result || result.payment.status !== "paid") {
    const isError = "error" in result;
    const Icon = isError ? TriangleAlert : Clock;
    return (
      <>
        <Icon className="size-10 text-primary" strokeWidth={1.75} aria-hidden="true" />
        <h1 className="mt-4 text-3xl">
          {isError ? "We could not check your payment" : "The payment is not finished"}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {isError
            ? `${result.error} If you have paid, it will also show in your payment history soon.`
            : "Stripe has not confirmed it yet. Check again in a moment, or go back to the booking."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button size="lg" onClick={checkAgain}>
            Check again
          </Button>
          <Link
            href="/dashboard/customer/bookings"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            My bookings
          </Link>
        </div>
      </>
    );
  }

  const { payment } = result;
  const facts = [
    ["Amount", formatBdt(payment.amount)],
    ["Transaction ID", payment.transactionId],
    ["Paid with", payment.method],
    ["Booking", payment.bookingCode],
  ];
  return (
    <>
      <CircleCheck className="size-10 text-primary" strokeWidth={1.75} aria-hidden="true" />
      <h1 className="mt-4 text-3xl">Payment received</h1>
      <p className="mt-3 text-muted-foreground">
        Thank you. {payment.packageName} is now fully paid.
      </p>
      <dl className="mt-7 grid gap-5 border-t pt-7 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 font-medium break-all">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={`/dashboard/customer/bookings/${payment.bookingId}`}
          className={buttonVariants({ size: "lg" })}
        >
          View booking
        </Link>
        <Link
          href="/dashboard/customer/payments"
          className={buttonVariants({ size: "lg", variant: "outline" })}
        >
          Payment history
        </Link>
      </div>
    </>
  );
}
