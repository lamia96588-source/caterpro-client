import { notFound } from "next/navigation";
import { cache } from "react";
import { ApiError, request } from "@/lib/http";
import type { PackageDetails } from "./types";

/** Cached for one request, so the page and its title share a single call. */
export const loadPackage = cache(async (id: string) => {
  try {
    return await request<PackageDetails>(`/api/packages/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
});
