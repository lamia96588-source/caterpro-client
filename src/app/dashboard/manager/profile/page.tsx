import type { Metadata } from "next";
import { requireRole } from "@/features/auth/session";
import { PageTitle } from "@/features/dashboard/page-title";
import { BusinessForm } from "@/features/profile/business-form";
import { ProfileForm } from "@/features/profile/profile-form";
import type { Account } from "@/features/profile/types";
import { serverApi } from "@/lib/server-api";

export const metadata: Metadata = { title: "Profile" };

export default async function ManagerProfile() {
  await requireRole("manager");
  const account = await serverApi<Account>("/api/account");
  return (
    <>
      <PageTitle title="Profile" />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <section className="rounded-xl border bg-card p-6">
          <h2 className="mb-5 text-xl">Your business</h2>
          <BusinessForm business={account.business} />
        </section>
        <section className="rounded-xl border bg-card p-6">
          <h2 className="mb-5 text-xl">Your account</h2>
          <ProfileForm account={account} />
        </section>
      </div>
    </>
  );
}
