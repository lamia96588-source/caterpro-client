import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { ManagerBookingsPage } from "@/features/manager/bookings-page";

export const metadata: Metadata = { title: "Events" };

const tabs = [
  ["upcoming", "Upcoming"],
  ["ongoing", "Ongoing"],
  ["completed", "Completed"],
] as const;

export default async function ManagerEvents({
  searchParams,
}: PageProps<"/dashboard/manager/events">) {
  await requireRole("manager");
  return (
    <ManagerBookingsPage
      title="Events"
      path="/dashboard/manager/events"
      tabs={tabs}
      searchParams={searchParams}
    />
  );
}
