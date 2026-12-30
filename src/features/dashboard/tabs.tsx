import { cn } from "cn";
import Link from "next/link";
import { withQuery } from "@/lib/query";

interface Props {
  path: string;
  /** Query value and label. The first one is the default. */
  tabs: readonly (readonly [value: string, label: string])[];
  current: string;
}

/** Filter links, so a filtered list can be refreshed and shared. */
export function Tabs({ path, tabs, current }: Props) {
  return (
    <nav aria-label="Filter by status" className="mb-6 overflow-x-auto">
      <ul className="flex gap-2 p-1">
        {tabs.map(([value, label], index) => (
          <li key={value}>
            <Link
              href={withQuery(path, { group: index === 0 ? "" : value })}
              aria-current={value === current ? "page" : undefined}
              className={cn(
                "block rounded-lg border px-4 py-2 font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                value === current
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card hover:bg-muted",
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export const currentTab = (tabs: Props["tabs"], value?: string) =>
  tabs.some(([known]) => known === value) ? value! : tabs[0]![0];
