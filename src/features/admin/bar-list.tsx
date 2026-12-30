import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
  title: string;
  /** What the numbers count, such as "bookings". */
  unit: string;
  rows: { key: string; label: string; value: number; href?: string }[];
  empty: ReactNode;
}

/** Horizontal bars with the value beside each one, so nothing depends on colour. */
export function BarList({ title, unit, rows, empty }: Props) {
  const max = Math.max(1, ...rows.map(({ value }) => value));

  return (
    <section className="rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="text-xl">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-4 text-muted-foreground">{empty}</p>
      ) : (
        <ul className="mt-5 grid gap-4">
          {rows.map(({ key, label, value, href }) => (
            <li key={key}>
              {href ? (
                <Link href={href} className="underline-offset-4 hover:underline">
                  {label}
                </Link>
              ) : (
                label
              )}
              <span className="mt-1.5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-3.5 rounded-r-sm bg-chart-1"
                  // The number needs room beside the longest bar
                  style={{ width: `calc((100% - 3.5rem) * ${value / max})` }}
                />
                <span className="font-semibold">
                  {value}
                  <span className="sr-only"> {unit}</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
