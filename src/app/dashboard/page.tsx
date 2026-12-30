import { redirect } from "next/navigation";
import { requireRole } from "@/features/auth/session";

/** Sends each person to the dashboard for their role. */
export default async function DashboardPage() {
  const { role } = await requireRole("customer", "manager", "admin");
  redirect(`/dashboard/${role}`);
}
