"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/form/field";
import { SubmitButton } from "@/components/form/submit-button";
import { TextareaField } from "@/components/form/textarea-field";
import type { Category } from "@/features/packages/types";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";
import { imageLink } from "@/lib/image-link";

const schema = z.object({
  name: z.string().trim().min(3, "Use at least 3 characters.").max(50, "Keep it under 50 characters."),
  description: z
    .string()
    .trim()
    .min(10, "Use at least 10 characters.")
    .max(160, "Keep it under 160 characters."),
  image: imageLink,
});

export function CategoryForm({ category }: { category?: Category }) {
  const router = useRouter();
  const [isLeaving, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: category?.name ?? "",
      description: category?.description ?? "",
      image: category?.image ?? "",
    },
  });

  return (
    <form
      method="post"
      noValidate
      className="grid max-w-2xl gap-5 rounded-xl border bg-card p-6"
      onSubmit={handleSubmit(async (values) => {
        try {
          await api(`/api/admin/categories${category ? `/${category._id}` : ""}`, {
            method: category ? "PATCH" : "POST",
            body: values,
          });
          toast.success(category ? "The category was saved." : "The category was added.");
          startTransition(() => {
            router.push("/dashboard/admin/categories");
            router.refresh();
          });
        } catch (error) {
          showFormError(error, setError);
        }
      })}
    >
      <Field label="Category name" error={errors.name?.message} {...register("name")} />
      <TextareaField
        label="Description"
        error={errors.description?.message}
        {...register("description")}
      />
      <Field
        label="Image link"
        placeholder="https://"
        error={errors.image?.message}
        {...register("image")}
      />
      <SubmitButton isBusy={isSubmitting || isLeaving} busyText="Saving category">
        {category ? "Save changes" : "Add category"}
      </SubmitButton>
    </form>
  );
}
