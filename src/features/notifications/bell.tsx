"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { buttonVariants } from "@/components/ui/button";
import { api } from "@/lib/api";
import { READ_EVENT, type Notification } from "./types";

interface Unread {
  count: number;
  latest: Pick<Notification, "_id" | "title"> | null;
}

const EVERY_MINUTE = 60_000;

/** Shows the number of unread notifications, and a toast when a new one arrives. */
export function NotificationBell() {
  const router = useRouter();
  const [count, setCount] = useState(0);
  const lastSeen = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    let isCurrent = true;

    async function check() {
      if (document.hidden) return;
      // A missed check does not matter, the next one is a minute away
      const unread = await api<Unread>("/api/notifications/unread").catch(() => null);
      if (!unread || !isCurrent) return;

      setCount(unread.count);
      const id = unread.latest?._id ?? null;
      const isNew = lastSeen.current !== undefined && id && id !== lastSeen.current;
      lastSeen.current = id;
      if (isNew) {
        toast.info(unread.latest!.title);
        router.refresh(); // The page may show the old status
      }
    }
    const clear = () => setCount(0);

    check();
    const timer = setInterval(check, EVERY_MINUTE);
    document.addEventListener("visibilitychange", check);
    window.addEventListener(READ_EVENT, clear);
    return () => {
      isCurrent = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener(READ_EVENT, clear);
    };
  }, [router]);

  return (
    <Link
      href="/dashboard/notifications"
      aria-label={count > 0 ? `Notifications, ${count} unread` : "Notifications"}
      className={buttonVariants({ variant: "ghost", size: "icon", className: "relative" })}
    >
      <Bell className="size-5" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}
