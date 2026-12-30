import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/features/brand/logo";

export default function HomePage() {
  return (
    <main className="m-auto grid max-w-xl justify-items-start gap-6 px-5 py-16">
      <Logo className="text-primary" />
      <h1 className="text-4xl sm:text-5xl">Catering for your event, booked in one place</h1>
      <p className="text-lg text-muted-foreground">
        Compare packages, send your event details and pay after the service is done.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/register" className={buttonVariants({ size: "lg" })}>
          Create an account
        </Link>
        <Link href="/login" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Log in
        </Link>
      </div>
    </main>
  );
}
