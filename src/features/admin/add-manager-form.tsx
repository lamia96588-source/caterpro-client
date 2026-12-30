"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";

const schema = z.object({ email: z.email("Enter a valid email.") });

export function AddManagerForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  return (
    <form
      method="post"
      noValidate
      className="flex flex-wrap items-start gap-3"
      onSubmit={handleSubmit(async ({ email }) => {
        try {
          await api("/api/admin/users/managers", { method: "POST", body: { email } });
          toast.success("This person is now a catering manager.");
          reset();
          router.refresh();
        } catch (error) {
          showFormError(error, setError);
        }
      })}
    >
      <div className="min-w-0 flex-1 basis-64">
        <Field
          label="Email of the new manager"
          type="email"
          hint="They need to register on the site first."
          error={errors.email?.message}
          {...register("email")}
        />
      </div>
      <Button type="submit" size="lg" className="mt-5.5" disabled={isSubmitting}>
        {isSubmitting ? "Adding" : "Add manager"}
      </Button>
    </form>
  );
}
