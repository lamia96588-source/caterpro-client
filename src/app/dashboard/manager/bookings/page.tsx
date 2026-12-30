import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { ManagerBookingsPage } from "@/features/manager/bookings-page";

export const metadata: Metadata = { title: "Booking requests" };

const tabs = [
  ["pending", "Pending"],
  ["rejected", "Rejected"],
  ["cancelled", "Cancelled"],
  ["all", "All bookings"],
] as const;

export default async function ManagerBookings({
  searchParams,
}: PageProps<"/dashboard/manager/bookings">) {
  await requireRole("manager");
  return (
    <ManagerBookingsPage
      title="Booking requests"
      path="/dashboard/manager/bookings"
      tabs={tabs}
      searchParams={searchParams}
    />
  );
}
