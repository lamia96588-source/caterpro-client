import type { ReactNode } from "react";
import { FoodImage } from "@/components/food-image";
import { MenuList } from "@/features/packages/menu-list";
import { Stars } from "@/features/reviews/stars";
import { formatBdt, formatDate, formatDateTime } from "@/lib/format";
import { BookingProgress } from "./progress";
import { BookingBadge, BookingPaymentBadge, isAwaitingPayment } from "./status-badge";
import type { BookingDetails } from "./types";

function paymentNote(booking: BookingDetails) {
  if (booking.paymentStatus === "paid") return "The full amount has been paid.";
  if (isAwaitingPayment(booking)) return "The event is complete. The full amount is now due.";
  return "The full amount is due after the event is marked as completed.";
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border bg-card p-5 sm:p-6">
      <h2 className="mb-5 text-xl">{title}</h2>
      {children}
    </section>
  );
}

interface Props {
  booking: BookingDetails;
  /** The other side of the booking. The admin sees both the caterer and the customer. */
  contacts: { title: string; name: string; lines: string[] }[];
  /** Notices and buttons for this viewer. */
  children?: ReactNode;
}

export function BookingView({ booking, contacts, children }: Props) {
  const isStopped = booking.status === "rejected" || booking.status === "cancelled";
  const facts = [
    ["Event type", booking.eventType],
    ["Date and time", formatDateTime(booking.eventAt)],
    ["Venue", booking.location],
    ["Guests", booking.guests],
    ["Phone", booking.phone],
    ["Special instructions", booking.instructions || "None"],
  ];

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-3xl">Booking {booking.code}</h1>
        <BookingBadge status={booking.status} />
      </div>
      {booking.rejectionReason && (
        <p className="mb-6 rounded-lg bg-destructive/10 px-5 py-4">
          <strong className="font-semibold">Reason from the caterer:</strong> {booking.rejectionReason}
        </p>
      )}
      {booking.cancellationReason && (
        <p className="mb-6 rounded-lg bg-destructive/10 px-5 py-4">
          <strong className="font-semibold">Cancelled by CaterPro:</strong> {booking.cancellationReason}
        </p>
      )}
      <div className="grid items-start gap-6 xl:grid-cols-[1.7fr_1fr]">
        <div className="grid gap-6">
          <Panel title="Event">
            <dl className="grid gap-5 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 font-medium break-words whitespace-pre-line">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title="Package">
            <div className="mb-7 flex items-center gap-4">
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
                <FoodImage src={booking.package.image} sizes="112px" />
              </div>
              <div>
                <p className="font-heading text-lg font-semibold">{booking.package.name}</p>
                <p className="text-muted-foreground">
                  {formatBdt(booking.package.pricePerPerson)} per person
                </p>
              </div>
            </div>
            <MenuList items={booking.package.menu} />
          </Panel>
          {booking.review && (
            <Panel title="Review">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Stars rating={booking.review.rating} />
                <span className="text-sm text-muted-foreground">
                  {formatDate(booking.review.createdAt)}
                </span>
              </div>
              <p className="mt-3 break-words whitespace-pre-line">{booking.review.comment}</p>
            </Panel>
          )}
        </div>

        <div className="grid gap-6 max-xl:order-first">
          <section className="rounded-xl bg-primary p-5 text-primary-foreground sm:p-6">
            <h2 className="text-lg">Total</h2>
            <p className="mt-1 font-heading text-3xl font-semibold">{formatBdt(booking.totalAmount)}</p>
            <p className="mt-1 text-primary-foreground/85">
              {formatBdt(booking.package.pricePerPerson)} × {booking.guests} guests
            </p>
            {!isStopped && (
              <div className="mt-5 grid justify-items-start gap-3 border-t border-primary-foreground/25 pt-5">
                {/* A paid badge has the colour of this panel, so it is turned around */}
                <div className="[&_.bg-primary]:bg-primary-foreground [&_.bg-primary]:text-primary">
                  <BookingPaymentBadge booking={booking} />
                </div>
                <p className="text-primary-foreground/85">{paymentNote(booking)}</p>
              </div>
            )}
          </section>
          {children}
          <Panel title="Progress">
            <BookingProgress booking={booking} />
          </Panel>
          {contacts.map((contact) => (
            <Panel key={contact.title} title={contact.title}>
              <p className="font-semibold">{contact.name}</p>
              {contact.lines.map((line) => (
                <p key={line} className="mt-1 break-words text-muted-foreground">
                  {line}
                </p>
              ))}
            </Panel>
          ))}
        </div>
      </div>
    </>
  );
}
