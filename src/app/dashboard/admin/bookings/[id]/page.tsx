import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { BookingView } from "@/features/bookings/booking-view";
import type { BookingDetails } from "@/features/bookings/types";
import { ActionButton } from "@/features/dashboard/action-button";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Booking details" };

const CLOSED = ["completed", "rejected", "cancelled"];

export default async function AdminBookingPage({
  params,
}: PageProps<"/dashboard/admin/bookings/[id]">) {
  await requireRole("admin");
  const path = `/api/admin/bookings/${encodeURIComponent((await params).id)}`;
  const booking = await serverApi<BookingDetails>(path);
  const { customer, business } = booking;

  return (
    <BookingView
      booking={booking}
      contacts={[
        {
          title: "Customer",
          name: customer?.name ?? "Deleted account",
          lines: [booking.phone, ...(customer ? [customer.email] : [])],
        },
        {
          title: "Caterer",
          name: business?.name ?? "No business name",
          lines: business ? [business.phone, business.address] : [],
        },
      ]}
    >
      {!CLOSED.includes(booking.status) && (
        <section className="grid justify-items-start gap-4 rounded-xl border bg-card p-5 sm:p-6">
          <h2 className="text-xl">Problem with this booking?</h2>
          <p className="text-muted-foreground">
            Cancel it if it is fraudulent, or if a reported problem cannot be solved.
          </p>
          <ActionButton
            path={`${path}/cancel`}
            variant="destructive"
            title="Cancel this booking?"
            description="The customer and the caterer will see your reason. You cannot undo this."
            reasonLabel="Reason"
            confirmLabel="Cancel booking"
            successText="The booking was cancelled."
          >
            Cancel booking
          </ActionButton>
        </section>
      )}
    </BookingView>
  );
}
