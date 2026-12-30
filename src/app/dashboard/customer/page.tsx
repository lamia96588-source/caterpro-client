import type { Metadata } from "next";
import { AccountCard } from "@/features/auth/account-card";
import { requireRole } from "@/features/auth/session";

export const metadata: Metadata = { title: "Customer dashboard" };

export default async function CustomerDashboard() {
  await requireRole("customer");
  return <AccountCard title="Customer dashboard" />;
}
