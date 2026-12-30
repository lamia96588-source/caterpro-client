import { LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  isBusy: boolean;
  busyText: string;
  children: ReactNode;
}

export function SubmitButton({ isBusy, busyText, children }: Props) {
  return (
    <Button type="submit" size="lg" className="w-full" disabled={isBusy}>
      {isBusy && <LoaderCircle className="animate-spin" />}
      {isBusy ? busyText : children}
    </Button>
  );
}
