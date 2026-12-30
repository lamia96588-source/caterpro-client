import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { AssistantChat } from "@/features/assistant/assistant-chat";
import { ROLE_LABELS, type Role } from "@/features/auth/roles";
import { requireRole } from "@/features/auth/session";
import { Logo } from "@/features/brand/logo";
import { DashboardNav } from "@/features/dashboard/dashboard-nav";
import { MobileDashboardNav } from "@/features/dashboard/mobile-dashboard-nav";
import { PageSkeleton } from "@/features/dashboard/page-skeleton";
import { NotificationBell } from "@/features/notifications/bell";
import { UserMenu } from "@/features/site/user-menu";

async function currentAccount() {
  const { name, email, image, role } = await requireRole("customer", "manager", "admin");
  return { name, email, image, role: role as Role };
}

async function SidebarContent() {
  const { name, role } = await currentAccount();
  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <DashboardNav role={role} />
      </div>
      <div className="border-t border-primary-foreground/20 px-3 pt-4">
        <p className="truncate font-semibold">{name}</p>
        <p className="text-sm text-primary-foreground/85">{ROLE_LABELS[role]}</p>
      </div>
    </>
  );
}

async function HeaderAccount() {
  const { name, email, image, role } = await currentAccount();
  return (
    <>
      <MobileDashboardNav role={role} />
      <Logo className="text-primary lg:hidden" />
      <div className="ml-auto flex items-center gap-3">
        <Link
          href="/"
          className={buttonVariants({ variant: "ghost", className: "hidden sm:inline-flex" })}
        >
          View website
        </Link>
        {role !== "admin" && <NotificationBell />}
        <UserMenu name={name} email={email} image={image} />
      </div>
      {role === "customer" && <AssistantChat isCompact />}
    </>
  );
}

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex flex-1">
      <aside className="sticky top-0 hidden h-dvh w-66 shrink-0 flex-col gap-8 bg-primary p-4 text-primary-foreground lg:flex">
        <div className="px-3 pt-2">
          <Logo />
        </div>
        <Suspense>
          <SidebarContent />
        </Suspense>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-18 items-center gap-3 border-b bg-card px-5 sm:px-8">
          <Suspense
            fallback={<div className="ml-auto size-10 animate-pulse rounded-full bg-muted" />}
          >
            <HeaderAccount />
          </Suspense>
        </header>
        <main className="flex-1 px-5 pt-9 pb-24 sm:px-8">
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
