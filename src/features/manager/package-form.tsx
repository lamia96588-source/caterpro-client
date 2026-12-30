"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition, type ReactNode } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/form/field";
import { SelectField } from "@/components/form/select-field";
import { SubmitButton } from "@/components/form/submit-button";
import { TextareaField } from "@/components/form/textarea-field";
import { Button } from "@/components/ui/button";
import { COURSES, type Category } from "@/features/packages/types";
import { api } from "@/lib/api";
import { showFormError } from "@/lib/form-error";
import { imageLink } from "@/lib/image-link";
import type { ManagerPackage } from "./types";

const toLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

// The API checks the same rules again
const schema = z.object({
  name: z.string().trim().min(3, "Use at least 3 characters.").max(80, "Keep it under 80 characters."),
  summary: z.string().trim().min(10, "Use at least 10 characters.").max(140, "Keep it under 140 characters."),
  description: z.string().trim().min(20, "Use at least 20 characters.").max(1500, "Keep it under 1500 characters."),
  categoryId: z.string().min(1, "Choose a category."),
  images: z.array(z.object({ url: imageLink })).min(1).max(5),
  pricePerPerson: z
    .int("Enter a whole number.")
    .min(50, "The lowest price is BDT 50.")
    .max(100_000, "The highest price is BDT 100,000."),
  minGuests: z.int("Enter a whole number.").min(1, "Enter at least 1.").max(5000, "Enter at most 5,000."),
  menu: z
    .array(
      z.object({
        name: z.string().trim().min(2, "Name this item.").max(80),
        description: z.string().trim().min(3, "Describe this item.").max(200),
        course: z.enum(COURSES, "Choose a food category."),
        image: z.union([z.literal(""), imageLink], "Use an image link that starts with https://"),
      }),
    )
    .min(1, "Add at least one menu item."),
  extras: z.string().refine((text) => {
    const lines = toLines(text);
    return lines.length <= 12 && lines.every((line) => line.length <= 160);
  }, "Use at most 12 lines of 160 characters."),
  isAvailable: z.boolean(),
});
type Values = z.infer<typeof schema>;

const emptyDish: Values["menu"][number] = {
  name: "",
  description: "",
  course: "Main Course",
  image: "",
};

function toFormValues(item?: ManagerPackage): Partial<Values> {
  if (!item) {
    return { images: [{ url: "" }], menu: [emptyDish], extras: "", categoryId: "", isAvailable: true };
  }
  return {
    ...item,
    images: item.images.map((url) => ({ url })),
    menu: item.menu.map((dish) => ({ ...dish, image: dish.image ?? "" })),
    extras: item.extras.join("\n"),
  };
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-xl border bg-card p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <h2 aria-hidden="true" className="mb-5 text-xl">
        {title}
      </h2>
      <div className="grid gap-5">{children}</div>
    </fieldset>
  );
}

interface Props {
  categories: Category[];
  item?: ManagerPackage;
  /** An admin may correct a package that belongs to a manager. */
  area?: "manager" | "admin";
}

export function PackageForm({ categories, item, area = "manager" }: Props) {
  const router = useRouter();
  const [isLeaving, startTransition] = useTransition();
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: toFormValues(item) });
  const images = useFieldArray({ control, name: "images" });
  const menu = useFieldArray({ control, name: "menu" });

  async function onSubmit(values: Values) {
    const body = {
      ...values,
      images: values.images.map(({ url }) => url),
      menu: values.menu.map(({ image, ...dish }) => (image ? { ...dish, image } : dish)),
      extras: toLines(values.extras),
    };
    try {
      const { _id } = await api<{ _id: string }>(
        `/api/${area}/packages${item ? `/${item._id}` : ""}`,
        { method: item ? "PUT" : "POST", body },
      );
      toast.success(item ? "The package was saved." : "The package was added.");
      startTransition(() => {
        router.push(`/dashboard/${area}/packages/${_id}`);
        router.refresh();
      });
    } catch (error) {
      showFormError(error, setError);
    }
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="grid max-w-4xl gap-6">
      <Panel title="Package">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Package name" error={errors.name?.message} {...register("name")} />
          <SelectField label="Category" error={errors.categoryId?.message} {...register("categoryId")}>
            <option value="" disabled>
              Choose one
            </option>
            {categories.map(({ _id, name }) => (
              <option key={_id} value={_id}>
                {name}
              </option>
            ))}
          </SelectField>
          <Field
            label="Price per person (BDT)"
            type="number"
            inputMode="numeric"
            error={errors.pricePerPerson?.message}
            {...register("pricePerPerson", { valueAsNumber: true })}
          />
          <Field
            label="Minimum guests"
            type="number"
            inputMode="numeric"
            error={errors.minGuests?.message}
            {...register("minGuests", { valueAsNumber: true })}
          />
        </div>
        <Field
          label="Short description"
          hint="Shown on the package card, up to 140 characters."
          error={errors.summary?.message}
          {...register("summary")}
        />
        <TextareaField label="Full description" error={errors.description?.message} {...register("description")} />
        <TextareaField
          label="Additional information (optional)"
          hint="One line for each point, such as serving staff or setup time."
          error={errors.extras?.message}
          {...register("extras")}
        />
        <label className="flex items-center gap-3 font-medium">
          <input type="checkbox" className="size-5 accent-primary" {...register("isAvailable")} />
          Customers can book this package
        </label>
      </Panel>

      <Panel title="Images">
        {images.fields.map((field, index) => (
          <div key={field.id} className="flex items-start gap-3">
            <div className="flex-1">
              <Field
                label={index === 0 ? "Main image link" : `Image link ${index + 1}`}
                placeholder="https://"
                error={errors.images?.[index]?.url?.message}
                {...register(`images.${index}.url`)}
              />
            </div>
            {images.fields.length > 1 && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="mt-6 size-11"
                aria-label={`Remove image ${index + 1}`}
                onClick={() => images.remove(index)}
              >
                <Trash2 />
              </Button>
            )}
          </div>
        ))}
        {images.fields.length < 5 && (
          <Button type="button" variant="outline" className="justify-self-start" onClick={() => images.append({ url: "" })}>
            <Plus />
            Add image
          </Button>
        )}
      </Panel>

      <Panel title="Menu">
        {menu.fields.map((field, index) => {
          const error = errors.menu?.[index];
          return (
            <div
              key={field.id}
              role="group"
              aria-label={`Menu item ${index + 1}`}
              className="grid gap-4 border-b pb-6 sm:grid-cols-2"
            >
              <Field label="Item name" error={error?.name?.message} {...register(`menu.${index}.name`)} />
              <SelectField label="Food category" error={error?.course?.message} {...register(`menu.${index}.course`)}>
                {COURSES.map((course) => (
                  <option key={course}>{course}</option>
                ))}
              </SelectField>
              <Field
                label="Short description"
                error={error?.description?.message}
                {...register(`menu.${index}.description`)}
              />
              <Field
                label="Image link (optional)"
                placeholder="https://"
                error={error?.image?.message}
                {...register(`menu.${index}.image`)}
              />
              {menu.fields.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  className="justify-self-start"
                  onClick={() => menu.remove(index)}
                >
                  <Trash2 />
                  Remove item {index + 1}
                </Button>
              )}
            </div>
          );
        })}
        {menu.fields.length < 40 && (
          <Button type="button" variant="outline" className="justify-self-start" onClick={() => menu.append(emptyDish)}>
            <Plus />
            Add menu item
          </Button>
        )}
      </Panel>

      <SubmitButton isBusy={isSubmitting || isLeaving} busyText="Saving package">
        {item ? "Save changes" : "Add package"}
      </SubmitButton>
    </form>
  );
}
