"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field } from "@/components/form/field";
import { SubmitButton } from "@/components/form/submit-button";
import { clearToken } from "@/lib/api";
import { authClient } from "./client";
import { registerSchema, type RegisterValues } from "./schemas";

export function RegisterForm({ next }: { next: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    setError,
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  async function onSubmit({ image, ...values }: RegisterValues) {
    const { error } = await authClient.signUp.email({
      ...values,
      ...(image && { image }),
    });
    if (error?.code?.startsWith("USER_ALREADY_EXISTS")) {
      setError("email", { message: "This email already has an account. Log in instead." }, { shouldFocus: true });
      return;
    }
    if (error) {
      setError("root", {
        message: error.message ?? "We could not create your account. Please try again.",
      });
      return;
    }
    clearToken();
    toast.success("Your account is ready.");
    router.replace(next);
    router.refresh();
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      {errors.root && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <Field label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Field
        label="Phone"
        type="tel"
        autoComplete="tel"
        hint="Caterers use this to reach you about your event."
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Field
        label="Profile photo link (optional)"
        type="url"
        placeholder="https://"
        error={errors.image?.message}
        {...register("image")}
      />
      <Field
        label="Password"
        type="password"
        autoComplete="new-password"
        hint="8 or more characters with uppercase, lowercase and a number."
        error={errors.password?.message}
        {...register("password")}
      />
      <SubmitButton isBusy={isSubmitting || isSubmitSuccessful} busyText="Creating account">
        Create account
      </SubmitButton>
    </form>
  );
}
