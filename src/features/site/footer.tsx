import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/features/brand/logo";
import { contactInfo, mainLinks, PARTNER_HREF } from "./config";
import { NewsletterForm } from "./newsletter-form";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    name: "X",
    href: "https://x.com/",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z",
  },
];

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-base">{title}</h2>
      <ul className="grid gap-2.5 text-primary-foreground/85 [&_a]:underline-offset-4 [&_a:hover]:text-secondary [&_a:hover]:underline">
        {children}
      </ul>
    </div>
  );
}

export async function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-12 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_0.8fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-primary-foreground/85">
            One place to compare catering packages, book for your event and pay after the food
            is served.
          </p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ name, href, path }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`CaterPro on ${name}`}
                  className="grid size-11 place-items-center rounded-lg border border-primary-foreground/30 transition-colors hover:border-secondary hover:text-secondary"
                >
                  <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Column title="Explore">
          {mainLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
          <li>
            <Link href={PARTNER_HREF}>Become a partner</Link>
          </li>
        </Column>

        <Column title="Contact">
          <li>
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          </li>
          <li>
            <a href={`tel:${contactInfo.phone.replace(/[^+\d]/g, "")}`}>{contactInfo.phone}</a>
          </li>
          <li>{contactInfo.address}</li>
          <li>{contactInfo.hours}</li>
        </Column>

        <div>
          <h2 className="mb-4 text-base">Newsletter</h2>
          <p className="mb-4 text-primary-foreground/85">New packages and seasonal menus, by email.</p>
          <NewsletterForm />
        </div>
      </div>
      <p className="mx-auto max-w-7xl border-t border-primary-foreground/20 px-5 py-6 text-sm text-primary-foreground/85 sm:px-8">
        © {await currentYear()} CaterPro. All rights reserved.
      </p>
    </footer>
  );
}
