import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { getFieldErrors } from "@/lib/api/errorMessages";
import { ApiError } from "@/types/api/common";

// Maps backend field names (PascalCase) onto form fields (camelCase).
// Returns true when at least one field error was applied.
export function applyServerFieldErrors<TValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TValues>,
  fields: readonly Path<TValues>[],
): boolean {
  if (!(error instanceof ApiError)) {
    return false;
  }

  const fieldErrors = getFieldErrors(error);
  let applied = false;

  fields.forEach((field) => {
    const name = String(field);
    const serverField = name.charAt(0).toUpperCase() + name.slice(1);
    const message = fieldErrors[serverField];

    if (message) {
      setError(field, { message });
      applied = true;
    }
  });

  return applied;
}
