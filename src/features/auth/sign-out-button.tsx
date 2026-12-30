"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { clearToken } from "@/lib/api";
import { authClient } from "./client";

export function SignOutButton() {
  const router = useRouter();
  const [isBusy, setIsBusy] = useState(false);

  async function signOut() {
    setIsBusy(true);
    const { error } = await authClient.signOut();
    if (error) {
      toast.error("We could not log you out. Please try again.");
      setIsBusy(false);
      return;
    }
    clearToken();
    router.replace("/");
    router.refresh();
  }

  return (
    <Button variant="outline" disabled={isBusy} onClick={signOut}>
      <LogOut />
      Log out
    </Button>
  );
}
