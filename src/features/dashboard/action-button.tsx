"use client";

import { useRouter } from "next/navigation";
import { useState, type ComponentProps, type ReactNode } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { TextareaField } from "@/components/form/textarea-field";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { ApiError, type RequestOptions } from "@/lib/http";

interface Props {
  children: ReactNode;
  path: string;
  method?: RequestOptions["method"];
  body?: Record<string, unknown>;
  title: string;
  description: string;
  confirmLabel: string;
  successText: string;
  /** Asks for a reason and sends it with the request. */
  reasonLabel?: string;
  redirectTo?: string;
  variant?: ComponentProps<typeof Button>["variant"];
}

/** A button that asks before it changes something, then refreshes the page. */
export function ActionButton({
  children,
  path,
  method = "POST",
  body,
  title,
  description,
  confirmLabel,
  successText,
  reasonLabel,
  redirectTo,
  variant,
}: Props) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState<string>();

  async function confirm() {
    setIsBusy(true);
    try {
      await api(path, { method, body: reasonLabel ? { ...body, reason } : body });
      setIsOpen(false);
      toast.success(successText);
      if (redirectTo) router.replace(redirectTo);
      router.refresh();
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      if (error.fields.reason) {
        setReasonError(error.fields.reason);
        return;
      }
      setIsOpen(false);
      toast.error(error.message);
      router.refresh(); // Someone else may have changed it first
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger render={<Button variant={variant} />}>{children}</AlertDialogTrigger>
      <AlertDialogContent className="p-5 data-[size=default]:sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-semibold">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-base">{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {reasonLabel && (
          <TextareaField
            name="reason"
            label={reasonLabel}
            value={reason}
            maxLength={300}
            error={reasonError}
            onChange={(event) => setReason(event.target.value)}
          />
        )}
        <AlertDialogFooter className="-mx-5 -mb-5 p-5">
          <AlertDialogCancel disabled={isBusy}>Go back</AlertDialogCancel>
          <Button
            variant={variant === "destructive" ? "destructive" : "default"}
            disabled={isBusy}
            onClick={confirm}
          >
            {isBusy ? "Please wait" : confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
