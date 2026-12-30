import { cn } from "cn";
import { Check } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { statusLabel } from "./status-badge";
import type { BookingDetails, BookingStatus } from "./types";

const STEPS: BookingStatus[] = ["pending", "confirmed", "preparing", "in_progress", "completed"];

/** Every step of the booking, with the time each one happened. */
export function BookingProgress({ booking }: { booking: BookingDetails }) {
  const isStopped = booking.status === "rejected" || booking.status === "cancelled";
  const steps = isStopped ? booking.history.map(({ status }) => status) : STEPS;

  return (
    <ol className="grid">
      {steps.map((step, index) => {
        const at = booking.history.find(({ status }) => status === step)?.at;
        return (
          <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn("absolute top-6 bottom-0 left-3 w-0.5 -translate-x-1/2", at ? "bg-primary" : "bg-border")}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "relative grid size-6 shrink-0 place-items-center rounded-full border-2",
                at ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card",
              )}
            >
              {at && <Check className="size-3.5" strokeWidth={3} />}
            </span>
            <div>
              <p className={at ? "font-semibold" : "text-muted-foreground"}>
                {step === "pending" ? "Request sent" : statusLabel(step)}
              </p>
              <p className="text-sm text-muted-foreground">{at ? formatDateTime(at) : "Not yet"}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
