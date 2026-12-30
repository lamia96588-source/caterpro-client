import type { Business, MenuItem } from "@/features/packages/types";

export const EVENT_TYPES = [
  "Wedding",
  "Corporate event",
  "Birthday party",
  "Outdoor event",
  "Family gathering",
  "Other",
] as const;

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "in_progress"
  | "completed"
  | "rejected"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface BookingSummary {
  _id: string;
  code: string;
  packageId: string;
  customerId: string;
  managerId: string;
  package: { name: string; image: string; pricePerPerson: number };
  eventType: string;
  eventAt: string;
  location: string;
  phone: string;
  guests: number;
  instructions: string;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  customer?: { name: string; email: string };
  business?: Business;
}

export interface BookingDetails extends BookingSummary {
  package: BookingSummary["package"] & { menu: MenuItem[] };
  history: { status: BookingStatus; at: string }[];
  rejectionReason?: string;
  cancellationReason?: string;
  review?: { rating: number; comment: string; createdAt: string };
}

export interface Payment {
  _id: string;
  transactionId: string;
  bookingId: string;
  bookingCode: string;
  packageName: string;
  amount: number;
  method: string | null;
  status: PaymentStatus;
  createdAt: string;
  paidAt: string | null;
  customer?: { name: string; email: string };
  /** Only in answers to the admin. */
  business?: Business;
}
