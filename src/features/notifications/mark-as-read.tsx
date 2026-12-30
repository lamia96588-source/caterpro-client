"use client";

import { useEffect } from "react";
import { api } from "@/lib/api";
import { READ_EVENT } from "./types";

/** Seeing the list counts as reading it. New ones stay marked until the next visit. */
export function MarkAsRead() {
  useEffect(() => {
    api("/api/notifications/read", { method: "POST" }).then(
      () => window.dispatchEvent(new Event(READ_EVENT)),
      () => {}, // They simply stay unread
    );
  }, []);
  return null;
}
