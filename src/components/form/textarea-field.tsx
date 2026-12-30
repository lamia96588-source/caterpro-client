import type { ComponentProps } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props extends ComponentProps<typeof Textarea> {
  name: string;
  label: string;
  error?: string;
  hint?: string;
}

export function TextareaField({ label, error, hint, name, ...textarea }: Props) {
  const message = error ?? hint;
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea
        id={name}
        name={name}
        className="min-h-28 bg-card px-3"
        aria-invalid={Boolean(error)}
        aria-describedby={message ? `${name}-message` : undefined}
        {...textarea}
      />
      {message && (
        <p
          id={`${name}-message`}
          className={error ? "text-sm text-destructive" : "text-sm text-muted-foreground"}
        >
          {message}
        </p>
      )}
    </div>
  );
}
