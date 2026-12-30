"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field } from "@/components/form/field";
import { SubmitButton } from "@/components/form/submit-button";
import { clearToken } from "@/lib/api";
import { authClient } from "./client";
import { loginSchema, type LoginValues } from "./schemas";

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    setError,
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginValues) {
    const { error } = await authClient.signIn.email(values);
    if (error) {
      setError("root", {
        message:
          error.status === 401
            ? "That email and password do not match. Please try again."
            : (error.message ?? "We could not log you in. Please try again."),
      });
      return;
    }
    clearToken();
    toast.success("You are logged in.");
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
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Field
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <SubmitButton isBusy={isSubmitting || isSubmitSuccessful} busyText="Logging in">
        Log in
      </SubmitButton>
    </form>
  );
}
