import { cn } from "cn";

interface Props {
  isAvailable: boolean;
  isHidden: boolean;
  isSuspended?: boolean;
}

export function SaleStatus({ isAvailable, isHidden, isSuspended }: Props) {
  const [label, style] = isHidden
    ? ["Hidden by admin", "bg-destructive/10 text-destructive"]
    : isSuspended
      ? ["Manager inactive", "bg-destructive/10 text-destructive"]
      : isAvailable
        ? ["On sale", "bg-secondary text-secondary-foreground"]
        : ["Off sale", "bg-muted"];
  return (
    <span className={cn("inline-block rounded-md px-2.5 py-1 text-sm font-semibold whitespace-nowrap", style)}>
      {label}
    </span>
  );
}
