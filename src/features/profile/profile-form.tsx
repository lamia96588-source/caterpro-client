"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/form/field";
import { SubmitButton } from "@/components/form/submit-button";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";
import { formatDate } from "@/lib/format";
import type { Account } from "./types";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(60, "That name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{7,18}$/, "Enter a valid phone number."),
  address: z.string().trim().max(160, "Keep it under 160 characters."),
  image: z.union([z.literal(""), z.url({ protocol: /^https$/, error: "Use an https image link." })], {
    error: "Use an https image link.",
  }),
});

export function ProfileForm({ account }: { account: Account }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: account.name,
      phone: account.phone ?? "",
      address: account.address ?? "",
      image: account.image ?? "",
    },
  });

  return (
    <form
      method="post"
      noValidate
      className="grid gap-5"
      onSubmit={handleSubmit(async (values) => {
        try {
          await api("/api/account", { method: "PATCH", body: values });
          toast.success("Your profile was saved.");
          router.refresh();
        } catch (error) {
          showFormError(error, setError);
        }
      })}
    >
      <p className="text-muted-foreground">
        {account.email}
        <br />
        Member since {formatDate(account.memberSince)}
      </p>
      <Field label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <Field label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <Field
        label="Address (optional)"
        autoComplete="street-address"
        error={errors.address?.message}
        {...register("address")}
      />
      <Field
        label="Profile image link (optional)"
        type="url"
        placeholder="https://"
        error={errors.image?.message}
        {...register("image")}
      />
      <SubmitButton isBusy={isSubmitting} busyText="Saving">
        Save profile
      </SubmitButton>
    </form>
  );
}
