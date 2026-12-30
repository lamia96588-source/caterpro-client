import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { BookingView, Panel } from "@/features/bookings/booking-view";
import { isAwaitingPayment } from "@/features/bookings/status-badge";
import type { BookingDetails } from "@/features/bookings/types";
import { ActionButton } from "@/features/dashboard/action-button";
import { PayButton } from "@/features/payments/pay-button";
import { ReviewForm } from "@/features/reviews/review-form";
import { formatBdt } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Booking details" };

export default async function CustomerBooking({
  params,
  searchParams,
}: PageProps<"/dashboard/customer/bookings/[id]">) {
  await requireRole("customer");
  const path = `/api/bookings/${encodeURIComponent((await params).id)}`;
  const booking = await serverApi<BookingDetails>(path);
  const { business } = booking;

  return (
    <BookingView
      booking={booking}
      contacts={[
        {
          title: "Your caterer",
          name: business?.name ?? "Caterer",
          lines: business ? [business.phone, business.address] : [],
        },
      ]}
    >
      {booking.status === "pending" && (
        <ActionButton
          path={`${path}/cancel`}
          variant="destructive"
          title="Cancel this request?"
          description="The caterer will no longer see it as open. To book again you will need to send a new request."
          confirmLabel="Cancel request"
          successText="Your booking request was cancelled."
        >
          Cancel request
        </ActionButton>
      )}
      {isAwaitingPayment(booking) && (
        <Panel title="Pay for your event">
          {(await searchParams).payment === "stopped" && (
            <p role="status" className="mb-4 rounded-lg bg-accent px-4 py-3">
              You left the payment page before paying. You can start again at any time.
            </p>
          )}
          <p className="mb-5 text-muted-foreground">
            You pay the full amount once, by card, on the secure page of Stripe.
          </p>
          <PayButton bookingId={booking._id}>{`Pay ${formatBdt(booking.totalAmount)}`}</PayButton>
        </Panel>
      )}
      {booking.status === "completed" && !booking.review && (
        <Panel title="How was the service?">
          <ReviewForm bookingId={booking._id} />
        </Panel>
      )}
    </BookingView>
  );
}
