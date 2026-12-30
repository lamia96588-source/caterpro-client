"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { SubmitButton } from "@/components/form/submit-button";
import { TextareaField } from "@/components/form/textarea-field";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";

const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

const reviewSchema = z.object({
  // A radio input gives its value as text
  rating: z.enum(["1", "2", "3", "4", "5"], "Choose a rating."),
  comment: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(600, "Keep it under 600 characters."),
});
type ReviewValues = z.infer<typeof reviewSchema>;

export function ReviewForm({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ReviewValues>({ resolver: zodResolver(reviewSchema) });
  const chosen = Number(useWatch({ control, name: "rating" }) ?? 0);

  async function onSubmit({ rating, comment }: ReviewValues) {
    try {
      await api(`/api/bookings/${bookingId}/review`, {
        method: "POST",
        body: { rating: Number(rating), comment },
      });
      toast.success("Thank you. Your review is now on the package page.");
      router.refresh();
    } catch (error) {
      showFormError(error, setError);
    }
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <fieldset aria-describedby={errors.rating ? "rating-message" : undefined}>
        <legend className="mb-2 text-sm font-medium">Your rating</legend>
        <div className="flex items-center gap-1">
          {LABELS.map((label, index) => (
            <label key={label} className="cursor-pointer rounded-md p-1 has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
              <input type="radio" value={index + 1} className="sr-only" {...register("rating")} />
              <Star
                aria-hidden="true"
                strokeWidth={1.75}
                className={cn("size-7 text-primary", index < chosen && "fill-primary")}
              />
              <span className="sr-only">
                {index + 1} of 5, {label}
              </span>
            </label>
          ))}
          {chosen > 0 && (
            <span aria-hidden="true" className="ml-2 text-muted-foreground">
              {LABELS[chosen - 1]}
            </span>
          )}
        </div>
        {errors.rating && (
          <p id="rating-message" className="mt-2 text-sm text-destructive">
            {errors.rating.message}
          </p>
        )}
      </fieldset>
      <TextareaField
        label="Your review"
        maxLength={600}
        hint="Your first name is shown with it."
        error={errors.comment?.message}
        {...register("comment")}
      />
      <SubmitButton isBusy={isSubmitting} busyText="Sending review">
        Send review
      </SubmitButton>
    </form>
  );
}
