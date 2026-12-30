import type { Metadata } from "next";
import { UserPage } from "@/features/admin/user-page";
import { requireRole } from "@/features/auth/session";

export const metadata: Metadata = { title: "Customer" };

export default async function AdminCustomersDetails({ params }: PageProps<"/dashboard/admin/customers/[id]">) {
  await requireRole("admin");
  return <UserPage id={(await params).id} role="customer" />;
}
