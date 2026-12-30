import {
  CalendarCheck,
  ClipboardList,
  LayoutDashboard,
  Search,
  Soup,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/features/auth/roles";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const navItems: Record<Role, NavItem[]> = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/customer/packages", label: "Explore packages", icon: Search },
    { href: "/dashboard/customer/bookings", label: "My bookings", icon: ClipboardList },
    { href: "/dashboard/customer/payments", label: "Payments", icon: Wallet },
    { href: "/dashboard/customer/profile", label: "Profile", icon: UserRound },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager/packages", label: "Packages", icon: Soup },
    { href: "/dashboard/manager/bookings", label: "Booking requests", icon: ClipboardList },
    { href: "/dashboard/manager/events", label: "Events", icon: CalendarCheck },
    { href: "/dashboard/manager/payments", label: "Payments", icon: Wallet },
    { href: "/dashboard/manager/profile", label: "Profile", icon: UserRound },
  ],
  admin: [{ href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard }],
};
