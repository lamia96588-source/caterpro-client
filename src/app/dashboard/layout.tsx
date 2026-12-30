import { Suspense } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "@/features/brand/logo";
import { ROLE_LABELS, type Role } from "@/features/auth/roles";
import { requireRole } from "@/features/auth/session";
import { SignOutButton } from "@/features/auth/sign-out-button";

async function AccountMenu() {
  const user = await requireRole("customer", "manager", "admin");
  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right text-sm leading-tight sm:block">
        <p className="font-semibold">{user.name}</p>
        <p className="text-muted-foreground">{ROLE_LABELS[user.role as Role]}</p>
      </div>
      <Avatar size="lg">
        {user.image && <AvatarImage src={user.image} alt="" referrerPolicy="no-referrer" />}
        <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <SignOutButton />
    </div>
  );
}

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <>
      <header className="flex h-18 items-center justify-between gap-4 border-b bg-card px-5 sm:px-8">
        <Logo className="text-primary" />
        <Suspense fallback={<div className="h-10 w-40 animate-pulse rounded-lg bg-muted" />}>
          <AccountMenu />
        </Suspense>
      </header>
      <main className="flex-1 px-5 py-10 sm:px-8">
        <Suspense
          fallback={
            <div role="status" aria-label="Loading" className="h-40 animate-pulse rounded-lg bg-muted" />
          }
        >
          {children}
        </Suspense>
      </main>
    </>
  );
}
