import type { Metadata } from "next";
import Image from "next/image";
import { PartnerBanner } from "@/features/site/partner-banner";
import ghoroa from "../../../../public/images/packages/ghoroa-table.webp";
import family from "../../../../public/images/categories/family.webp";

export const metadata: Metadata = {
  title: "About us",
  description: "Why CaterPro exists and how it works for customers and caterers.",
};

const rules = [
  {
    title: "The price is fixed",
    text: "Every package has one price per person. We multiply it by your guest count, and that is the total. Nobody can change it later, including the caterer.",
  },
  {
    title: "The menu is complete",
    text: "Each package lists every dish that will be on the table, so you know what your guests will eat before you send a request.",
  },
  {
    title: "Payment comes last",
    text: "You do not pay to book. The payment option opens after the caterer marks your event as completed, and you pay the full amount once.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Booking a caterer should not take twenty phone calls
          </h1>
          <div className="mt-6 grid max-w-xl gap-4 text-lg text-muted-foreground">
            <p>
              Planning food for an event usually means calling several kitchens, asking each one
              for a menu, and trying to compare prices that were never written down.
            </p>
            <p>
              CaterPro puts that in one place. Caterers publish their packages with the full menu
              and a fixed price. Customers compare them, choose a date and send a request.
            </p>
          </div>
        </div>
        <Image
          src={ghoroa}
          alt="A Bengali family meal with rice, hilsa curry, dal and bhortas"
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-4/3 w-full rounded-xl object-cover"
        />
      </section>

      <section className="bg-accent">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="text-3xl sm:text-4xl">Three rules every booking follows</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {rules.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-primary pt-5">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-3 text-accent-foreground/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Image
          src={family}
          alt="A home dining table filled with shared dishes"
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-4/3 w-full rounded-xl object-cover"
        />
        <div>
          <h2 className="text-3xl sm:text-4xl">Who does what</h2>
          <dl className="mt-6 divide-y [&_dd]:mt-1 [&_dd]:text-muted-foreground [&_div]:py-5 [&_dt]:font-heading [&_dt]:text-lg [&_dt]:font-semibold">
            <div>
              <dt>Customers</dt>
              <dd>Choose a package, send event details, follow the progress and leave a review.</dd>
            </div>
            <div>
              <dt>Catering managers</dt>
              <dd>Publish packages, accept or decline requests and run each event to completion.</dd>
            </div>
            <div>
              <dt>The CaterPro team</dt>
              <dd>Approves caterers, removes misleading packages and helps when a booking goes wrong.</dd>
            </div>
          </dl>
        </div>
      </section>

      <PartnerBanner />
    </>
  );
}
