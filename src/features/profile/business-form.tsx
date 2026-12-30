"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/form/field";
import { SubmitButton } from "@/components/form/submit-button";
import { TextareaField } from "@/components/form/textarea-field";
import type { Business } from "@/features/packages/types";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";
import { imageLink } from "@/lib/image-link";

const schema = z.object({
  businessName: z.string().trim().min(3, "Use at least 3 characters.").max(80),
  description: z.string().trim().min(20, "Use at least 20 characters.").max(400),
  businessPhone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{7,18}$/, "Enter a valid phone number."),
  businessAddress: z.string().trim().min(5, "Enter the business address.").max(160),
  businessImage: imageLink,
});

export function BusinessForm({ business }: { business: Business | null }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      businessName: business?.name ?? "",
      description: business?.description ?? "",
      businessPhone: business?.phone ?? "",
      businessAddress: business?.address ?? "",
      businessImage: business?.image ?? "",
    },
  });

  return (
    <form
      method="post"
      noValidate
      className="grid gap-5"
      onSubmit={handleSubmit(async (values) => {
        try {
          await api("/api/manager/business", {
            method: "PUT",
            body: {
              name: values.businessName,
              description: values.description,
              phone: values.businessPhone,
              address: values.businessAddress,
              image: values.businessImage,
            },
          });
          toast.success("Your business details were saved.");
          router.refresh();
        } catch (error) {
          showFormError(error, setError);
        }
      })}
    >
      <Field label="Business name" error={errors.businessName?.message} {...register("businessName")} />
      <TextareaField
        label="Description"
        hint="Customers see this on every package you publish."
        error={errors.description?.message}
        {...register("description")}
      />
      <Field
        label="Business phone"
        type="tel"
        error={errors.businessPhone?.message}
        {...register("businessPhone")}
      />
      <Field
        label="Business address"
        error={errors.businessAddress?.message}
        {...register("businessAddress")}
      />
      <Field
        label="Business image link"
        placeholder="https://"
        error={errors.businessImage?.message}
        {...register("businessImage")}
      />
      <SubmitButton isBusy={isSubmitting} busyText="Saving">
        Save business
      </SubmitButton>
    </form>
  );
}
