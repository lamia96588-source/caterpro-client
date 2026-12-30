import Link from "next/link";
import { cn } from "cn";

/** A serving cloche. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="CaterPro home"
      className={cn(
        "inline-flex items-center gap-2 rounded-md font-heading text-xl font-bold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <svg viewBox="0 0 32 28" className="h-7 w-8" aria-hidden="true">
        <circle cx="16" cy="3.5" r="2.5" fill="currentColor" />
        <path d="M4 20a12 12 0 0 1 24 0Z" fill="currentColor" />
        <path
          d="M9 17.5a7.5 7.5 0 0 1 5-5"
          fill="none"
          stroke="var(--secondary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="1" y="22.5" width="30" height="3.5" rx="1.75" fill="currentColor" />
      </svg>
      CaterPro
    </Link>
  );
}
