"use client";

import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/features/brand/logo";

interface Props {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function ErrorPage({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="m-auto grid max-w-md justify-items-start gap-5 px-5 py-16">
      <Logo className="text-primary" />
      <h1 className="text-3xl">Something went wrong</h1>
      <p className="text-muted-foreground">
        The page could not be shown. Try again, and contact us if it keeps happening.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        {/* A full page load, so a broken state is not carried along */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className={buttonVariants({ variant: "outline" })}>
          Back to home
        </a>
      </div>
    </main>
  );
}
