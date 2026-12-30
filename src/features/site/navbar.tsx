import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { getUser } from "@/features/auth/session";
import { Logo } from "@/features/brand/logo";
import { NotificationBell } from "@/features/notifications/bell";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { UserMenu } from "./user-menu";

async function AccountArea() {
  const user = await getUser();

  return (
    <div className="flex items-center gap-2">
      {user ? (
        <>
          <Link
            href="/dashboard"
            className={buttonVariants({ variant: "ghost", className: "hidden lg:inline-flex" })}
          >
            Dashboard
          </Link>
          {user.role !== "admin" && <NotificationBell />}
          <UserMenu name={user.name} email={user.email} image={user.image} />
        </>
      ) : (
        <>
          <Link
            href="/login"
            className={buttonVariants({ variant: "ghost", className: "hidden sm:inline-flex" })}
          >
            Log in
          </Link>
          <Link
            href="/register"
            className={buttonVariants({ className: "hidden sm:inline-flex" })}
          >
            Register
          </Link>
        </>
      )}
      <MobileNav isLoggedIn={Boolean(user)} />
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo className="text-primary" />
        <nav aria-label="Main" className="hidden lg:block">
          <Suspense>
            <NavLinks className="flex gap-1" />
          </Suspense>
        </nav>
        <Suspense
          fallback={<div className="h-10 w-10 animate-pulse rounded-lg bg-muted sm:w-40" />}
        >
          <AccountArea />
        </Suspense>
      </div>
    </header>
  );
}
