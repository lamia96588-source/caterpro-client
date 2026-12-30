import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { toast } from "sonner";
import { ApiError } from "./http";

/** Puts server messages under their inputs, and anything else in a toast. */
export function showFormError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
) {
  if (!(error instanceof ApiError)) throw error;
  const fields = Object.entries(error.fields);
  for (const [name, message] of fields) setError(name as Path<T>, { message });
  if (fields.length === 0) toast.error(error.message);
}
