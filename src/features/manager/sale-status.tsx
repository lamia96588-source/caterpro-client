import { cn } from "cn";

export function SaleStatus({ isAvailable, isHidden }: { isAvailable: boolean; isHidden: boolean }) {
  const [label, style] = isHidden
    ? ["Hidden by admin", "bg-destructive/10 text-destructive"]
    : isAvailable
      ? ["On sale", "bg-secondary text-secondary-foreground"]
      : ["Off sale", "bg-muted"];
  return (
    <span className={cn("inline-block rounded-md px-2.5 py-1 text-sm font-semibold whitespace-nowrap", style)}>
      {label}
    </span>
  );
}
