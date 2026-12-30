import { cn } from "cn";

/** Column counts that leave no empty cell in the last row. */
const columns: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "sm:grid-cols-3",
};

interface Stat {
  label: string;
  value: string | number;
}

export function Stats({ items }: { items: Stat[] }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border",
        columns[items.length],
      )}
    >
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end gap-1 bg-card p-5 max-lg:odd:last:col-span-2"
        >
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="font-heading text-2xl font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
