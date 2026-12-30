import { cn } from "cn";
import type { BookingStatus, BookingSummary, PaymentStatus } from "./types";

const styles = {
  waiting: "bg-muted text-foreground",
  active: "bg-secondary text-secondary-foreground",
  done: "bg-primary text-primary-foreground",
  stopped: "bg-destructive/10 text-destructive",
};

const statuses: Record<BookingStatus, [label: string, style: keyof typeof styles]> = {
  pending: ["Pending", "waiting"],
  confirmed: ["Confirmed", "active"],
  preparing: ["Preparation", "active"],
  in_progress: ["In progress", "active"],
  completed: ["Completed", "done"],
  rejected: ["Rejected", "stopped"],
  cancelled: ["Cancelled", "stopped"],
};

const payments: Record<PaymentStatus, [label: string, style: keyof typeof styles]> = {
  pending: ["Pending", "waiting"],
  paid: ["Paid", "done"],
  failed: ["Failed", "stopped"],
  refunded: ["Refunded", "waiting"],
};

function Badge({ value: [label, style] }: { value: [string, keyof typeof styles] }) {
  return (
    <span
      className={cn(
        "inline-block rounded-md px-2.5 py-1 text-sm font-semibold whitespace-nowrap",
        styles[style],
      )}
    >
      {label}
    </span>
  );
}

export const statusLabel = (status: BookingStatus) => statuses[status][0];

export const BookingBadge = ({ status }: { status: BookingStatus }) => (
  <Badge value={statuses[status]} />
);

export const PaymentBadge = ({ status }: { status: PaymentStatus }) => (
  <Badge value={payments[status]} />
);

export const isAwaitingPayment = ({
  status,
  paymentStatus,
}: Pick<BookingSummary, "status" | "paymentStatus">) =>
  status === "completed" && paymentStatus !== "paid" && paymentStatus !== "refunded";

/** What the payment means for this booking right now. */
export function BookingPaymentBadge({ booking }: { booking: BookingSummary }) {
  if (booking.status === "rejected" || booking.status === "cancelled") {
    return <span className="text-muted-foreground">Not needed</span>;
  }
  if (isAwaitingPayment(booking)) return <Badge value={["Awaiting payment", "active"]} />;
  return <PaymentBadge status={booking.paymentStatus} />;
}
