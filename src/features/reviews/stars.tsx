import { cn } from "cn";
import { Star } from "lucide-react";

export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn("size-4.5 text-primary", star <= Math.round(rating) && "fill-primary")}
        />
      ))}
    </span>
  );
}
