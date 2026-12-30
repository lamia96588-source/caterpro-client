import type { Metadata } from "next";
import { AccountCard } from "@/features/auth/account-card";
import { requireRole } from "@/features/auth/session";

export const metadata: Metadata = { title: "Admin dashboard" };

export default async function AdminDashboard() {
  await requireRole("admin");
  return <AccountCard title="Admin dashboard" />;
}
