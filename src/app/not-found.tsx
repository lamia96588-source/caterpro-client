import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SiteFrame } from "@/features/site/site-frame";
import cloche from "../../public/images/cloche.webp";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteFrame>
      <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2">
        <div className="flex flex-col items-start">
          <p className="font-heading text-7xl font-bold text-primary sm:text-8xl">404</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">Nothing under this lid</h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            This page does not exist, or it has moved. Check the address or start again from the
            homepage.
          </p>
          <Link
            href="/"
            className={buttonVariants({ size: "lg", className: "mt-8" })}
          >
            Back to home
          </Link>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-primary">
          <Image
            src={cloche}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-bottom"
          />
        </div>
      </section>
    </SiteFrame>
  );
}
