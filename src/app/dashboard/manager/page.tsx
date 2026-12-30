import type { Metadata } from "next";
import { AccountCard } from "@/features/auth/account-card";
import { requireRole } from "@/features/auth/session";

export const metadata: Metadata = { title: "Catering Manager dashboard" };

export default async function ManagerDashboard() {
  await requireRole("manager");
  return <AccountCard title="Catering Manager dashboard" />;
}
