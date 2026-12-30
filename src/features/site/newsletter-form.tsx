"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** Interface only, as the project brief asks. Nothing is stored, and it says so. */
export function NewsletterForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.info("The newsletter has not started yet. Your email was not saved.");
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-md gap-2">
      <Input
        type="email"
        name="email"
        required
        autoComplete="email"
        aria-label="Email for the newsletter"
        placeholder="Your email"
        className="border-primary-foreground/40 bg-transparent placeholder:text-primary-foreground/70"
      />
      <Button type="submit" variant="secondary" className="h-11">
        Subscribe
      </Button>
    </form>
  );
}
