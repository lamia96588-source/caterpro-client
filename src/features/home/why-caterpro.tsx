import { BadgeCheck, CreditCard, LayoutList, ReceiptText, Soup } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import wedding from "../../../public/images/categories/wedding.webp";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Verified catering partners",
    text: "An admin approves every caterer before they can list a package.",
  },
  {
    icon: Soup,
    title: "Flexible catering packages",
    text: "From a 20-person office lunch to a full wedding feast.",
  },
  {
    icon: ReceiptText,
    title: "Transparent pricing",
    text: "Price per person times guests. The total never changes after you book.",
  },
  {
    icon: LayoutList,
    title: "Easy booking management",
    text: "Every request, date and status sits in one dashboard.",
  },
  {
    icon: CreditCard,
    title: "Secure online payments",
    text: "Pay once, online, after the caterer completes your event.",
  },
];

export function WhyCaterPro() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16">
      <Reveal className="relative min-h-80 overflow-hidden rounded-xl lg:min-h-full">
        <Image
          src={wedding}
          alt="Long wedding tables set with white flowers and plum napkins"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </Reveal>
      <div>
        <h2 className="text-3xl sm:text-4xl">Why choose CaterPro?</h2>
        <ul className="mt-8 divide-y">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 py-5">
              <Icon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
