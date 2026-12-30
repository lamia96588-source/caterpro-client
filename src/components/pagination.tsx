import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import type { PageMeta } from "@/lib/http";
import { withQuery, type Query } from "@/lib/query";

interface Props {
  path: string;
  query: Query;
  meta: PageMeta;
}

export function Pagination({ path, query, meta: { page, pages } }: Props) {
  if (pages <= 1) return null;
  const link = (target: number) => withQuery(path, { ...query, page: target > 1 ? `${target}` : "" });
  const style = buttonVariants({ variant: "outline" });

  return (
    <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-4">
      {page > 1 && (
        <Link href={link(page - 1)} className={style}>
          <ChevronLeft />
          Previous
        </Link>
      )}
      <span className="text-muted-foreground">
        Page {page} of {pages}
      </span>
      {page < pages && (
        <Link href={link(page + 1)} className={style}>
          Next
          <ChevronRight />
        </Link>
      )}
    </nav>
  );
}
