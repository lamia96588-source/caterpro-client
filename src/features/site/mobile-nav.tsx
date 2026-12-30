"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NavLinks } from "./nav-links";

export function MobileNav({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Open menu" className="lg:hidden" />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="grid gap-6 px-4 text-base">
          <NavLinks className="grid gap-1" onNavigate={close} />
          <div className="grid gap-3 border-t pt-6">
            {isLoggedIn ? (
              <Link href="/dashboard" onClick={close} className={buttonVariants({ size: "lg" })}>
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/register" onClick={close} className={buttonVariants({ size: "lg" })}>
                  Register
                </Link>
                <Link
                  href="/login"
                  onClick={close}
                  className={buttonVariants({ size: "lg", variant: "outline" })}
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
