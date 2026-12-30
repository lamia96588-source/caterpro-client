import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { clearToken } from "@/lib/api";
import { authClient } from "./client";

export function useSignOut() {
  const router = useRouter();
  const [isBusy, setIsBusy] = useState(false);

  async function signOut() {
    setIsBusy(true);
    const { error } = await authClient.signOut();
    setIsBusy(false);
    if (error) {
      toast.error("We could not log you out. Please try again.");
      return;
    }
    clearToken();
    toast.success("You are logged out.");
    router.replace("/");
    router.refresh();
  }

  return { signOut, isBusy };
}
