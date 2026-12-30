"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field } from "@/components/form/field";
import { SelectField } from "@/components/form/select-field";
import { SubmitButton } from "@/components/form/submit-button";
import { TextareaField } from "@/components/form/textarea-field";
import { showFormError } from "@/lib/form-error";
import { request } from "@/lib/http";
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
      showFormError(error, setError);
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
      <SelectField label="What is it about?" {...register("topic")}>
        {Object.entries(topics).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </SelectField>
      <TextareaField
        label="Message"
        rows={6}
        error={errors.message?.message}
        {...register("message")}
      />
      <SubmitButton isBusy={isSubmitting} busyText="Sending message">
        Send message
      </SubmitButton>
    </form>
  );
}
