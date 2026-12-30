import type { ReactNode } from "react";
import { AssistantChat } from "@/features/assistant/assistant-chat";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

/** Navbar and footer around a public page. Also used by the 404 page. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-secondary focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content" className="flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
      <AssistantChat />
    </>
  );
}
