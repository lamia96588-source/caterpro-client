import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { ProfileForm } from "@/features/profile/profile-form";
import type { Account } from "@/features/profile/types";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Profile" };

export default async function CustomerProfile() {
  await requireRole("customer");
  const account = await serverApi<Account>("/api/account");
  return (
    <>
      <PageTitle title="Profile" />
      <div className="max-w-2xl rounded-xl border bg-card p-6">
        <ProfileForm account={account} />
      </div>
    </>
  );
}
