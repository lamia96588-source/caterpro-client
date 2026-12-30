import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { BookingView } from "@/features/bookings/booking-view";
import { BookingActions, type ManagerBooking } from "@/features/manager/booking-actions";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Booking details" };

export default async function ManagerBookingPage({
  params,
}: PageProps<"/dashboard/manager/bookings/[id]">) {
  await requireRole("manager");
  const path = `/api/manager/bookings/${encodeURIComponent((await params).id)}`;
  const booking = await serverApi<ManagerBooking>(path);

  return (
    <BookingView
      booking={booking}
      contacts={[
        {
          title: "Customer",
          name: booking.customer?.name ?? "Deleted account",
          lines: [booking.phone, ...(booking.customer ? [booking.customer.email] : [])],
        },
      ]}
    >
      <BookingActions booking={booking} path={path} />
    </BookingView>
  );
}
