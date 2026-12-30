import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { ArrivalMessage } from "@/components/arrival-message";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "CaterPro", template: "%s | CaterPro" },
  description:
    "Compare catering packages, book for your event date and pay after the service is done.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${figtree.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        {children}
        <Toaster position="top-center" />
        <ArrivalMessage />
      </body>
    </html>
  );
}
