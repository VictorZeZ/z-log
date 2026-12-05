"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { Button } from "@/components/ui/button";
import { useChangePassword } from "@/hooks/api/useChangePassword";
import { clearAuthCookies } from "@/lib/api/client";
import { handleApiError } from "@/lib/api/errorHandler";
import { applyServerFieldErrors } from "@/lib/api/formErrors";
import { useAppDispatch } from "@/lib/store/hooks";
import { clearUser } from "@/lib/store/userSlice";
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "@/lib/validations/account";
import { SettingsField } from "./SettingsField";

export function PasswordPanel() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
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

  // The backend revokes every refresh token, including this session's.
  const endSession = () => {
    clearAuthCookies();
    dispatch(clearUser());
    queryClient.removeQueries();
    router.replace("/login");
  };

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
