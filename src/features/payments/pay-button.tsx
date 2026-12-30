"use client";

import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/http";

export function PayButton({ bookingId, children }: { bookingId: string; children: string }) {
  const [isBusy, setIsBusy] = useState(false);

  // The browser's Back button can bring this page back exactly as it was left
  useEffect(() => {
    const reset = () => setIsBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function pay() {
    setIsBusy(true);
    try {
      const { url } = await api<{ url: string }>(`/api/bookings/${bookingId}/pay`, { method: "POST" });
      window.location.assign(url);
    } catch (error) {
      setIsBusy(false);
      if (!(error instanceof ApiError)) throw error;
      toast.error(error.message);
    }
  }

  return (
    <Button size="lg" className="w-full" disabled={isBusy} onClick={pay}>
      {isBusy && <LoaderCircle className="animate-spin" />}
      {isBusy ? "Opening payment page" : children}
    </Button>
  );
}
