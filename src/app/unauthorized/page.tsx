import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/features/brand/logo";

export const metadata: Metadata = { title: "No access" };

export default function UnauthorizedPage() {
  return (
    <main className="m-auto grid max-w-md justify-items-start gap-5 px-5 py-16">
      <Logo className="text-primary" />
      <h1 className="text-3xl">This page belongs to another role</h1>
      <p className="text-muted-foreground">
        You are logged in, but your account cannot open this part of CaterPro.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard" className={buttonVariants()}>
          Go to my dashboard
        </Link>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
