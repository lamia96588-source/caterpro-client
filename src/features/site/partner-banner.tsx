import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import corporate from "../../../public/images/categories/corporate.webp";
import { PARTNER_HREF } from "./config";

export function PartnerBanner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8">
      <div className="grid overflow-hidden rounded-xl bg-primary text-primary-foreground md:grid-cols-[1.2fr_1fr]">
        <div className="px-6 py-12 sm:px-12 sm:py-16">
          <h2 className="text-3xl sm:text-4xl">Do you run a catering business?</h2>
          <p className="mt-4 max-w-md text-primary-foreground/85">
            List your packages, accept bookings for the dates you want and keep every event in
            one dashboard.
          </p>
          <Link
            href={PARTNER_HREF}
            className={buttonVariants({ size: "lg", variant: "secondary", className: "mt-8" })}
          >
            Become a catering partner
          </Link>
        </div>
        <div className="relative min-h-56">
          <Image
            src={corporate}
            alt="Catering trays lined up beside a meeting room"
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
