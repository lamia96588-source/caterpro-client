import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PARTNER_HREF } from "@/features/site/config";
import kacchi from "../../../public/images/packages/royal-kacchi.webp";

export function Hero() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1600px] lg:min-h-[min(42rem,calc(100dvh-4.5rem))] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-20 lg:pr-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <h1 className="text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">
            Good food for the whole guest list
          </h1>
          <p className="mt-6 max-w-lg text-lg text-primary-foreground/85">
            Compare catering packages with fixed prices, book one for your event date, and pay
            after the food is served.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/packages" className={buttonVariants({ size: "lg", variant: "secondary" })}>
              Explore catering services
            </Link>
            <Link
              href={PARTNER_HREF}
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className:
                  "border-primary-foreground/40 bg-transparent hover:bg-primary-foreground/10 hover:text-primary-foreground",
              })}
            >
              Become a catering partner
            </Link>
          </div>
        </div>
        <div className="relative min-h-80 sm:min-h-96">
          <Image
            src={kacchi}
            alt="Kacchi biryani in a brass pot with roast chicken and glasses of borhani"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
