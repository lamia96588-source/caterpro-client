import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/features/contact/contact-form";
import { isTopic } from "@/features/contact/schema";
import { contactInfo } from "@/features/site/config";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Ask about a booking, a payment or joining CaterPro as a caterer.",
};

const details = [
  { icon: Mail, label: "Email", value: contactInfo.email },
  { icon: Phone, label: "Phone", value: contactInfo.phone },
  { icon: MapPin, label: "Office", value: contactInfo.address },
  { icon: Clock, label: "Hours", value: contactInfo.hours },
];

async function FormForTopic({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const { topic } = await searchParams;
  return <ContactForm topic={isTopic(topic) ? topic : "booking"} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24">
      <div>
        <h1 className="text-4xl sm:text-5xl">Contact us</h1>
        <p className="mt-5 max-w-md text-lg text-muted-foreground">
          Ask about a package, a booking or a payment. If you run a kitchen and want to join,
          tell us what you cook and where you serve.
        </p>
        <dl className="mt-10 grid gap-6">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4">
              <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div className="rounded-xl border bg-card p-6 sm:p-9">
        <Suspense
          fallback={
            <div role="status" aria-label="Loading form" className="h-120 animate-pulse rounded-lg bg-muted" />
          }
        >
          <FormForTopic searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
