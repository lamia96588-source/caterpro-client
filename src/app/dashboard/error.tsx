"use client";

import { useEffect } from "react";
import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";

interface Props {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function DashboardError({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="grid justify-items-center gap-5">
      <div className="w-full">
        <Notice title="This page did not load">
          Our server is not answering right now. Your data is safe. Please try again in a moment.
        </Notice>
      </div>
      <Button onClick={() => retry()}>Try again</Button>
    </div>
  );
}
