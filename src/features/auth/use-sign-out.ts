import { useState } from "react";
import { toast } from "sonner";
import { goWithMessage } from "@/lib/full-navigation";
import { authClient } from "./client";

export function useSignOut() {
  const [isBusy, setIsBusy] = useState(false);

  async function signOut() {
    setIsBusy(true);
    const { error } = await authClient.signOut();
    setIsBusy(false);
    if (error) {
      toast.error("We could not log you out. Please try again.");
      return;
    }
    goWithMessage("/", "You are logged out.");
  }

  return { signOut, isBusy };
}
