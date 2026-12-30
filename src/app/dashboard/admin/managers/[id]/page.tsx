import type { Metadata } from "next";
import { UserPage } from "@/features/admin/user-page";
import { requireRole } from "@/features/auth/session";

export const metadata: Metadata = { title: "Catering manager" };

export default async function AdminManagersDetails({ params }: PageProps<"/dashboard/admin/managers/[id]">) {
  await requireRole("admin");
  return <UserPage id={(await params).id} role="manager" />;
}
