"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { mainLinks } from "./config";

interface Props {
  className?: string;
  onNavigate?: () => void;
}

export function NavLinks({ className, onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {mainLinks.map(({ href, label }) => {
        const isCurrent = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "block rounded-lg px-3 py-2 font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
                isCurrent && "bg-accent",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
