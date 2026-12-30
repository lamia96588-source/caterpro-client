import { CalendarCheck, ClipboardList, PartyPopper, UtensilsCrossed } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const steps = [
  {
    icon: UtensilsCrossed,
    title: "Explore packages",
    text: "Read the full menu, the price per person and the minimum guest count.",
  },
  {
    icon: ClipboardList,
    title: "Send your event details",
    text: "Add the date, place, number of guests and anything the kitchen should know.",
  },
  {
    icon: CalendarCheck,
    title: "Confirm your quotation",
    text: "See the fixed total at once. The caterer checks the date and accepts.",
  },
  {
    icon: PartyPopper,
    title: "Enjoy your event",
    text: "Follow the preparation from your dashboard, then pay when it is done.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-accent">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <h2 className="text-3xl sm:text-4xl">How CaterPro works</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal order={index} className="border-t-2 border-primary pt-5">
                <div className="flex items-center justify-between">
                  <Icon className="size-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-heading text-3xl font-semibold text-primary">{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-accent-foreground/80">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
