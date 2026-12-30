import {
  Bell,
  CalendarCheck,
  ChefHat,
  ClipboardList,
  LayoutDashboard,
  Mail,
  Search,
  Soup,
  Tags,
  UserRound,
  UsersRound,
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
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/customer/profile", label: "Profile", icon: UserRound },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager/packages", label: "Packages", icon: Soup },
    { href: "/dashboard/manager/bookings", label: "Booking requests", icon: ClipboardList },
    { href: "/dashboard/manager/events", label: "Events", icon: CalendarCheck },
    { href: "/dashboard/manager/payments", label: "Payments", icon: Wallet },
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/manager/profile", label: "Profile", icon: UserRound },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/managers", label: "Catering managers", icon: ChefHat },
    { href: "/dashboard/admin/customers", label: "Customers", icon: UsersRound },
    { href: "/dashboard/admin/packages", label: "Packages", icon: Soup },
    { href: "/dashboard/admin/categories", label: "Categories", icon: Tags },
    { href: "/dashboard/admin/bookings", label: "Bookings", icon: ClipboardList },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: Wallet },
    { href: "/dashboard/admin/messages", label: "Messages", icon: Mail },
    { href: "/dashboard/admin/profile", label: "Profile", icon: UserRound },
  ],
};
