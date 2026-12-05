"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Button } from "@/components/ui/button";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { pendingEmailChangeQueryKey } from "@/hooks/api/usePendingEmailChange";
import { useRequestEmailChange } from "@/hooks/api/useRequestEmailChange";
import { handleApiError } from "@/lib/api/errorHandler";
import { applyServerFieldErrors } from "@/lib/api/formErrors";
import {
  requestEmailChangeSchema,
  type RequestEmailChangeFormValues,
} from "@/lib/validations/account";
import { ApiError } from "@/types/api/common";
import { SettingsField, settingsInputClassName } from "./SettingsField";

type EmailChangeRequestFormProps = {
  onClose: () => void;
};

export function EmailChangeRequestForm({
  onClose,
}: EmailChangeRequestFormProps) {
  const queryClient = useQueryClient();
  const { mutate: requestChange, isPending } = useRequestEmailChange();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RequestEmailChangeFormValues>({
    resolver: zodResolver(requestEmailChangeSchema),
    defaultValues: { newEmail: "", currentPassword: "" },
  });

  const refreshPending = () =>
    queryClient.invalidateQueries({ queryKey: pendingEmailChangeQueryKey });

  const handleError = (error: unknown) => {
    if (error instanceof ApiError && error.errorCode === "ALREADY_EXISTS") {
      if (error.details?.resource === "User") {
        setError("newEmail", {
          message: "This email address is already in use.",
        });
        return;
      }

      toast.info("You already have an active email change request.");
      refreshPending();
      return;
    }

    if (
      !applyServerFieldErrors(error, setError, ["newEmail", "currentPassword"])
    ) {
      handleApiError(error);
    }
  };

  const onSubmit = (values: RequestEmailChangeFormValues) => {
    requestChange(values, {
      onSuccess: () => {
        toast.info("Verification code sent to your current email.");
        refreshPending();
      },
      onError: handleError,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
      noValidate
    >
      <DialogHeader>
        <DialogTitle>Change email address</DialogTitle>
        <DialogDescription>
          Enter your new address and current password. We&apos;ll send a code to
          your current email first, then another to the new address.
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-4">
        <SettingsField
          label="New email"
          htmlFor="change-email-new"
          error={errors.newEmail?.message}
        >
          <input
            id="change-email-new"
            type="email"
            autoFocus
            autoComplete="email"
            aria-invalid={!!errors.newEmail}
            className={settingsInputClassName}
            {...register("newEmail")}
          />
        </SettingsField>

        <SettingsField
          label="Current password"
          htmlFor="change-email-password"
          error={errors.currentPassword?.message}
        >
          <PasswordInput
            id="change-email-password"
            autoComplete="current-password"
            aria-invalid={!!errors.currentPassword}
            {...register("currentPassword")}
          />
        </SettingsField>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          Send code
        </Button>
      </DialogFooter>
    </form>
  );
}
