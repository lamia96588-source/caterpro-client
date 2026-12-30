import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Notice } from "@/components/notice";
import type { Category } from "@/features/packages/types";
import { request } from "@/lib/http";

const grid = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5";

export async function Categories() {
  await connection();
  const items = await request<Category[]>("/api/categories").catch(() => null);

  if (!items?.length) {
    return (
      <Notice title={items ? "No categories yet" : "Categories did not load"}>
        {items
          ? "Please check back soon."
          : "Our server is not answering right now. Please refresh the page in a moment."}
      </Notice>
    );
  }
  return (
    <ul className={grid}>
      {items.map((item) => (
        <li key={item._id}>
          <Link
            href={`/packages?category=${item.slug}`}
            className="group flex h-full flex-col rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-muted">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 240px, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-104 motion-reduce:transition-none"
              />
            </div>
            <h3 className="mt-3 text-lg leading-snug underline-offset-4 group-hover:underline">
              {item.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.packageCount} {item.packageCount === 1 ? "package" : "packages"}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CategoriesSkeleton() {
  return (
    <div role="status" aria-label="Loading categories" className={`${grid} animate-pulse`}>
      {[0, 1, 2, 3, 4].map((key) => (
        <div key={key}>
          <div className="aspect-4/5 rounded-xl bg-muted" />
          <div className="mt-3 h-5 w-3/4 rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}
