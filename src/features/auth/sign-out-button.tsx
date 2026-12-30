"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSignOut } from "./use-sign-out";

export function SignOutButton() {
  const { signOut, isBusy } = useSignOut();
  return (
    <Button variant="outline" disabled={isBusy} onClick={signOut}>
      <LogOut />
      Log out
    </Button>
  );
}
