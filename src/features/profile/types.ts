import type { Role } from "@/features/auth/roles";
import type { Business } from "@/features/packages/types";

export interface Account {
  name: string;
  email: string;
  image: string | null;
  phone: string | null;
  address: string | null;
  role: Role;
  memberSince: string;
  business: Business | null;
}
