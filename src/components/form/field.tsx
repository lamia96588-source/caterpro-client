import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FieldProps extends ComponentProps<typeof Input> {
  name: string;
  label: string;
  error?: string;
  hint?: string;
}

/** Label, input and message, linked together for screen readers. */
export function Field({ label, error, hint, name, ...input }: FieldProps) {
  const messageId = `${name}-message`;
  const message = error ?? hint;

  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        {...input}
      />
      {message && (
        <p
          id={messageId}
          className={error ? "text-sm text-destructive" : "text-sm text-muted-foreground"}
        >
          {message}
        </p>
      )}
    </div>
  );
}
