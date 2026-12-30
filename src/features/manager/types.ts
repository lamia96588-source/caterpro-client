import type { MenuItem, PackageSummary } from "@/features/packages/types";

export type ManagerSummary = Record<
  | "packages"
  | "total"
  | "pending"
  | "confirmed"
  | "completed"
  | "awaitingPayment"
  | "awaitingAmount"
  | "revenue"
  | "transactions",
  number
>;

interface ManagerFields {
  isAvailable: boolean;
  isHidden: boolean;
  isFeatured: boolean;
  bookingCount: number;
}

export interface ManagerPackageSummary extends PackageSummary, ManagerFields {
  menuCount: number;
}

export interface ManagerPackage extends Omit<PackageSummary, "image">, ManagerFields {
  categoryId: string;
  description: string;
  images: string[];
  menu: MenuItem[];
  extras: string[];
}
