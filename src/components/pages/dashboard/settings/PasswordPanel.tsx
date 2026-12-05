"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { Button } from "@/components/ui/button";
import { useChangePassword } from "@/hooks/api/useChangePassword";
import { useEndSession } from "@/hooks/useEndSession";
import { handleApiError } from "@/lib/api/errorHandler";
import { applyServerFieldErrors } from "@/lib/api/formErrors";
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "@/lib/validations/account";
import { SettingsField } from "./SettingsField";

export function PasswordPanel() {
  const endSession = useEndSession();
  const { mutate: changePassword, isPending } = useChangePassword();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = ({
    currentPassword,
    newPassword,
  }: ChangePasswordFormValues) => {
    changePassword(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          toast.success("Password changed. Please log in again.");
          endSession();
        },
        onError: (error) => {
          if (
            !applyServerFieldErrors(error, setError, [
              "currentPassword",
              "newPassword",
            ])
          ) {
            handleApiError(error);
          }
        },
      },
    );
  };

  return (
    <DashboardPanel
      title="Password"
      description="Changing your password signs you out on every device."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
        noValidate
      >
        <SettingsField
          label="Current password"
          htmlFor="current-password"
          error={errors.currentPassword?.message}
        >
          <PasswordInput
            id="current-password"
            autoComplete="current-password"
            aria-invalid={!!errors.currentPassword}
            {...register("currentPassword")}
          />
        </SettingsField>

        <div className="grid gap-4 sm:grid-cols-2">
          <SettingsField
            label="New password"
            htmlFor="new-password"
            error={errors.newPassword?.message}
          >
            <PasswordInput
              id="new-password"
              autoComplete="new-password"
              aria-invalid={!!errors.newPassword}
              {...register("newPassword")}
            />
          </SettingsField>

          <SettingsField
            label="Confirm new password"
            htmlFor="confirm-new-password"
            error={errors.confirmNewPassword?.message}
          >
            <PasswordInput
              id="confirm-new-password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmNewPassword}
              {...register("confirmNewPassword")}
            />
          </SettingsField>
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending}>
            Change password
          </Button>
        </div>
      </form>
    </DashboardPanel>
  );
}
