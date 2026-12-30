import { cn } from "cn";
import { formatBdt } from "@/lib/format";
import type { PlatformSummary } from "./types";

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const monthName = (month: string, style: "short" | "long") =>
  new Intl.DateTimeFormat("en-GB", { month: style, year: style === "long" ? "numeric" : undefined, timeZone: "UTC" })
    .format(new Date(`${month}-01T00:00:00Z`));

/** The next round number that splits into four even steps. */
function axisTop(max: number) {
  const unit = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 4, 6, 8, 10].map((step) => step * unit).find((top) => top >= max)!;
}

export function RevenueChart({ months }: { months: PlatformSummary["monthlyRevenue"] }) {
  const max = Math.max(...months.map(({ revenue }) => revenue));

  return (
    <section className="rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="text-xl">Revenue by month</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Payments received in the last twelve months, in BDT
      </p>
      {max === 0 ? (
        <p className="mt-6 text-muted-foreground">
          No payments in this period. Revenue appears here when customers pay for completed events.
        </p>
      ) : (
        <>
          <Columns months={months} top={axisTop(max)} />
          <details className="mt-5">
            <summary className="w-fit cursor-pointer font-medium">Show as a table</summary>
            <table className="mt-3 w-full max-w-sm">
              <caption className="sr-only">Revenue by month</caption>
              <tbody className="divide-y">
                {months.map(({ month, revenue }) => (
                  <tr key={month}>
                    <th scope="row" className="py-2 text-left font-normal">
                      {monthName(month, "long")}
                    </th>
                    <td className="py-2 text-right tabular-nums">{formatBdt(revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>
      )}
    </section>
  );
}

function Columns({ months, top }: { months: PlatformSummary["monthlyRevenue"]; top: number }) {
  return (
    <div className="mt-8 flex gap-3 pb-8">
      <div aria-hidden="true" className="relative h-56 w-10 shrink-0 text-right text-sm text-muted-foreground tabular-nums">
        {[4, 3, 2, 1, 0].map((step) => (
          <span key={step} className="absolute right-0 translate-y-1/2" style={{ bottom: `${step * 25}%` }}>
            {compact.format((top * step) / 4)}
          </span>
        ))}
      </div>
      <div className="relative h-56 flex-1">
        <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between">
          {[4, 3, 2, 1, 0].map((step) => (
            <span key={step} className="h-px bg-border" />
          ))}
        </div>
        <ul className="relative flex h-full">
          {months.map(({ month, revenue }, index) => (
            <li
              key={month}
              tabIndex={0}
              aria-label={`${monthName(month, "long")}: ${formatBdt(revenue)}`}
              className="group relative flex h-full flex-1 items-end justify-center rounded-md outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span
                className="w-3/5 max-w-6 rounded-t-sm bg-chart-1"
                style={{ height: `${(revenue / top) * 100}%` }}
              />
              <span
                className={cn(
                  "pointer-events-none absolute -top-3 z-10 hidden rounded-lg border bg-popover px-3 py-2 text-sm whitespace-nowrap shadow-md group-hover:block group-focus-visible:block",
                  index < 3 && "left-0",
                  index >= months.length - 3 && "right-0",
                )}
              >
                <strong className="block font-semibold">{formatBdt(revenue)}</strong>
                {monthName(month, "long")}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-full mt-2 text-sm text-muted-foreground",
                  index % 2 === 0 && "max-sm:hidden",
                )}
              >
                {monthName(month, "short")}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
