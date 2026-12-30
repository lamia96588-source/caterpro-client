import { connection } from "next/server";
import { Reveal } from "@/components/motion/reveal";
import { Stars } from "@/features/reviews/stars";
import type { Review } from "@/features/reviews/types";
import { request } from "@/lib/http";

/** Real reviews of completed bookings. The section is left out until there are some. */
export async function Testimonials() {
  await connection();
  const reviews = await request<Review[]>("/api/reviews").catch(() => []);
  if (reviews.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8">
      <h2 className="mb-10 text-3xl sm:text-4xl">What customers say</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {reviews.map((review, index) => (
          <li key={review._id}>
            <Reveal order={index} className="h-full">
              <figure className="flex h-full flex-col rounded-xl border bg-card p-6">
                <Stars rating={review.rating} />
                <blockquote className="mt-4 mb-6 line-clamp-6 break-words">{review.comment}</blockquote>
                <figcaption className="mt-auto">
                  <p className="font-semibold">{review.customerName}</p>
                  <p className="text-sm text-muted-foreground">{review.packageName}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
