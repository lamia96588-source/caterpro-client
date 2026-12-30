import { connection } from "next/server";
import { formatDate } from "@/lib/format";
import { requestPage, type PageMeta } from "@/lib/http";
import { Stars } from "./stars";
import type { Review } from "./types";

export async function PackageReviews({ packageId }: { packageId: string }) {
  await connection();
  const result = await requestPage<Review>(`/api/packages/${packageId}/reviews?limit=6`).catch(
    () => null,
  );
  if (!result) return <p className="text-muted-foreground">Reviews did not load. Please refresh the page.</p>;

  const { data, meta } = result;
  const { average, total } = meta as PageMeta & { average: number | null };
  if (average === null) {
    return <p className="text-muted-foreground">No reviews yet. Customers can write one after their event.</p>;
  }
  return (
    <>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <strong className="font-heading text-2xl font-semibold">{average.toFixed(1)}</strong>
        <Stars rating={average} />
        <span className="text-muted-foreground">
          {total} {total === 1 ? "review" : "reviews"}
        </span>
      </p>
      <ul className="mt-5 divide-y border-t">
        {data.map((review) => (
          <li key={review._id} className="py-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold">{review.customerName}</span>
              <Stars rating={review.rating} />
              <span className="text-sm text-muted-foreground">{formatDate(review.createdAt)}</span>
            </div>
            <p className="mt-2 break-words whitespace-pre-line">{review.comment}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
