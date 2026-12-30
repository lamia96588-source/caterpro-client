"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/form/field";
import { SelectField } from "@/components/form/select-field";
import { SubmitButton } from "@/components/form/submit-button";
import { TextareaField } from "@/components/form/textarea-field";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";
import { formatBdt } from "@/lib/format";
import { EVENT_TYPES } from "./types";

interface Props {
  packageId: string;
  pricePerPerson: number;
  minGuests: number;
  firstDay: string;
  lastDay: string;
  phone: string;
}

const makeSchema = ({ minGuests, firstDay, lastDay }: Props) =>
  z.object({
    eventType: z.enum(EVENT_TYPES, "Choose an event type."),
    eventDate: z
      .string()
      .min(1, "Choose the event date.")
      .refine((day) => !day || day >= firstDay, "Choose a date from tomorrow onwards.")
      .refine((day) => !day || day <= lastDay, "Choose a date within the next year."),
    eventTime: z.string().min(1, "Choose the serving time."),
    guests: z
      .int("Enter the number of guests.")
      .min(minGuests, `This package needs at least ${minGuests} guests.`)
      .max(10_000, "Enter at most 10,000 guests."),
    location: z.string().trim().min(10, "Write the full address of the venue.").max(200),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s-]{7,18}$/, "Enter a valid phone number."),
    instructions: z.string().trim().max(1000, "Keep it under 1000 characters."),
  });

export function BookingForm(props: Props) {
  const { packageId, pricePerPerson, minGuests, firstDay, lastDay, phone } = props;
  const router = useRouter();
  const [isLeaving, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(makeSchema(props)),
    defaultValues: { guests: minGuests, phone, instructions: "" },
  });
  const guests = useWatch({ control, name: "guests" });
  const isValidCount = Number.isInteger(guests) && guests >= minGuests;

  return (
    <form
      method="post"
      noValidate
      className="grid gap-5"
      onSubmit={handleSubmit(async (values) => {
        try {
          // No price here: the server reads it from the database
          const { _id } = await api<{ _id: string }>("/api/bookings", {
            method: "POST",
            body: { packageId, ...values },
          });
          toast.success("Your booking request was sent.");
          startTransition(() => router.push(`/dashboard/customer/bookings/${_id}`));
        } catch (error) {
          showFormError(error, setError);
        }
      })}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label="Event type"
          defaultValue=""
          error={errors.eventType?.message}
          {...register("eventType")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {EVENT_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </SelectField>
        <Field
          label="Number of guests"
          type="number"
          min={minGuests}
          inputMode="numeric"
          hint={`Minimum ${minGuests}`}
          error={errors.guests?.message}
          {...register("guests", { valueAsNumber: true })}
        />
        <Field
          label="Event date"
          type="date"
          min={firstDay}
          max={lastDay}
          error={errors.eventDate?.message}
          {...register("eventDate")}
        />
        <Field
          label="Serving time"
          type="time"
          error={errors.eventTime?.message}
          {...register("eventTime")}
        />
      </div>
      <Field
        label="Venue address"
        autoComplete="street-address"
        error={errors.location?.message}
        {...register("location")}
      />
      <Field
        label="Contact phone"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <TextareaField
        label="Special instructions (optional)"
        hint="Allergies, access to the venue, or anything the kitchen should know."
        error={errors.instructions?.message}
        {...register("instructions")}
      />
      <div aria-live="polite" className="flex items-baseline justify-between gap-4 border-t pt-5">
        <span className="text-muted-foreground">
          {isValidCount ? `${formatBdt(pricePerPerson)} × ${guests} guests` : "Total"}
        </span>
        <span className="font-heading text-2xl font-semibold">
          {isValidCount ? formatBdt(pricePerPerson * guests) : `From ${formatBdt(pricePerPerson * minGuests)}`}
        </span>
      </div>
      <SubmitButton isBusy={isSubmitting || isLeaving} busyText="Sending request">
        Send booking request
      </SubmitButton>
      <p className="text-center text-sm text-muted-foreground">
        Nothing to pay now. You can cancel until the caterer accepts.
      </p>
    </form>
  );
}
