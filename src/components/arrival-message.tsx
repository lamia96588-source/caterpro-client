"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { takeMessage } from "@/lib/full-navigation";

/** Shows the message left by the page before a full page load. */
export function ArrivalMessage() {
  useEffect(() => {
    const message = takeMessage();
    if (!message) return;
    // The toaster starts listening a moment after this effect
    setTimeout(() => toast.success(message));
  }, []);
  return null;
}
