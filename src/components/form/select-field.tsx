import { cn } from "cn";
import type { ComponentProps } from "react";
import { Label } from "@/components/ui/label";

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-lg border border-input bg-card px-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

interface Props extends ComponentProps<"select"> {
  name: string;
  label: string;
  error?: string;
}

export function SelectField({ label, error, name, ...select }: Props) {
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Select
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-message` : undefined}
        {...select}
      />
      {error && (
        <p id={`${name}-message`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
