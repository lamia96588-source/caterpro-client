import type { Metadata } from "next";
import { PageNotFound } from "@/features/site/page-not-found";
import { SiteFrame } from "@/features/site/site-frame";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteFrame>
      <PageNotFound />
    </SiteFrame>
  );
}
