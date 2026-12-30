import type { Role } from "@/features/auth/roles";
import type { BookingStatus } from "@/features/bookings/types";
import type { Business } from "@/features/packages/types";

export interface PlatformSummary {
  totals: Record<
    | "customers"
    | "managers"
    | "packages"
    | "bookings"
    | "active"
    | "completed"
    | "awaitingPayment"
    | "awaitingAmount"
    | "revenue"
    | "transactions",
    number
  >;
  /** The last twelve months, oldest first. `month` is "2027-01". */
  monthlyRevenue: { month: string; revenue: number }[];
  bookingStatuses: { status: BookingStatus; bookings: number }[];
  popularPackages: { _id: string; name: string; bookings: number; guests: number }[];
  bookingsByManager: { _id: string; name: string; bookings: number }[];
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  role: Role;
  status: "active" | "inactive";
  createdAt: string;
  bookingCount: number;
}

export interface ManagerUser extends User {
  business: Business | null;
  packageCount: number;
}

export interface UserDetails extends ManagerUser {
  completed: number;
  paidAmount: number;
  awaitingAmount: number;
}

export interface Message {
  _id: string;
  name: string;
  email: string;
  topic: "booking" | "partner" | "payment" | "other";
  message: string;
  isHandled: boolean;
  createdAt: string;
}
