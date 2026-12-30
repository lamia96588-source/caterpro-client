"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field } from "@/components/form/field";
import { SubmitButton } from "@/components/form/submit-button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, request } from "@/lib/http";
import { contactSchema, topics, type ContactValues, type Topic } from "./schema";

export function ContactForm({ topic }: { topic: Topic }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic },
  });

  async function onSubmit(values: ContactValues) {
    try {
      await request("/api/contact", { method: "POST", body: values });
      toast.success("Your message was sent. We will reply by email.");
      reset();
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      const fields = Object.entries(error.fields);
      for (const [name, message] of fields) {
        setError(name as keyof ContactValues, { message });
      }
      if (fields.length === 0) toast.error(error.message);
    }
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="topic">What is it about?</Label>
        <select
          id="topic"
          className="h-11 w-full rounded-lg border border-input bg-card px-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          {...register("topic")}
        >
          {Object.entries(topics).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={6}
          className="min-h-36 bg-card px-3"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="text-sm text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>
      <SubmitButton isBusy={isSubmitting} busyText="Sending message">
        Send message
      </SubmitButton>
    </form>
  );
}
