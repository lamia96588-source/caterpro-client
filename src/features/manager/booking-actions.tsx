import type { BookingDetails } from "@/features/bookings/types";
import { ActionButton } from "@/features/dashboard/action-button";
import { formatBdt, formatDate } from "@/lib/format";

export interface ManagerBooking extends BookingDetails {
  sameDayEvents: number;
}

const nextSteps = {
  confirmed: {
    status: "preparing",
    label: "Start preparation",
    description: "The customer will see that you have started preparing.",
  },
  preparing: {
    status: "in_progress",
    label: "Start the event",
    description: "Use this when your team begins serving at the venue.",
  },
  in_progress: {
    status: "completed",
    label: "Mark as completed",
    description: "The customer will then be asked to pay the full amount. You cannot undo this.",
  },
} as const;

/** Only the next allowed step is offered. The API checks the order again. */
export function BookingActions({ booking, path }: { booking: ManagerBooking; path: string }) {
  const { status, sameDayEvents, eventAt } = booking;

  if (status === "pending") {
    return (
      <section className="grid gap-4 rounded-xl border bg-card p-5 sm:p-6">
        <h2 className="text-xl">Your answer</h2>
        <p className="text-muted-foreground">
          {sameDayEvents === 0
            ? `You have no other events on ${formatDate(eventAt)}.`
            : `You already have ${sameDayEvents} ${sameDayEvents === 1 ? "event" : "events"} on ${formatDate(eventAt)}.`}
        </p>
        <div className="flex flex-wrap gap-3">
          <ActionButton
            path={`${path}/accept`}
            title="Accept this booking?"
            description={`You agree to serve ${booking.guests} guests on ${formatDate(eventAt)} for ${formatBdt(booking.totalAmount)}. The price cannot change after this.`}
            confirmLabel="Accept booking"
            successText="The booking is confirmed."
          >
            Accept
          </ActionButton>
          <ActionButton
            path={`${path}/reject`}
            variant="destructive"
            title="Reject this booking?"
            description="The customer will see your reason."
            reasonLabel="Reason"
            confirmLabel="Reject booking"
            successText="The booking was rejected."
          >
            Reject
          </ActionButton>
        </div>
      </section>
    );
  }

  if (!(status in nextSteps)) return null;
  const step = nextSteps[status as keyof typeof nextSteps];
  return (
    <section className="grid justify-items-start gap-4 rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="text-xl">Next step</h2>
      <p className="text-muted-foreground">{step.description}</p>
      <ActionButton
        path={`${path}/progress`}
        body={{ status: step.status }}
        title={`${step.label}?`}
        description={`${step.description} The event date is ${formatDate(eventAt)}.`}
        confirmLabel={step.label}
        successText="The event progress was updated."
      >
        {step.label}
      </ActionButton>
    </section>
  );
}
