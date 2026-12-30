import { cn } from "cn";
import type { User } from "./types";

export function AccountStatus({ status }: Pick<User, "status">) {
  return (
    <span
      className={cn(
        "inline-block rounded-md px-2.5 py-1 text-sm font-semibold",
        status === "active"
          ? "bg-secondary text-secondary-foreground"
          : "bg-destructive/10 text-destructive",
      )}
    >
      {status === "active" ? "Active" : "Inactive"}
    </span>
  );
}
