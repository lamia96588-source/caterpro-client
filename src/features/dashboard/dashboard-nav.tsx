"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/features/auth/roles";
import { navItems } from "./nav-items";

export function DashboardNav({ role, onNavigate }: { role: Role; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard">
      <ul className="grid gap-1">
        {navItems[role].map(({ href, label, icon: Icon }, index) => {
          const isCurrent = pathname === href || (index > 0 && pathname.startsWith(`${href}/`));
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-lg px-3 font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring",
                  isCurrent
                    ? "bg-secondary text-secondary-foreground"
                    : "hover:bg-primary-foreground/10",
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
