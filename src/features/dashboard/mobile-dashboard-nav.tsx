"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Role } from "@/features/auth/roles";
import { DashboardNav } from "./dashboard-nav";

export function MobileDashboardNav({ role }: { role: Role }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Open dashboard menu"
            className="lg:hidden"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="bg-primary text-base text-primary-foreground">
        <SheetHeader>
          <SheetTitle className="text-primary-foreground">Dashboard</SheetTitle>
        </SheetHeader>
        <div className="px-4">
          <DashboardNav role={role} onNavigate={() => setIsOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
