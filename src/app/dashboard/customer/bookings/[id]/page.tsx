import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { BookingView } from "@/features/bookings/booking-view";
import type { BookingDetails } from "@/features/bookings/types";
import { ActionButton } from "@/features/dashboard/action-button";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Booking details" };

export default async function CustomerBooking({
  params,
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
    </BookingView>
  );
}
