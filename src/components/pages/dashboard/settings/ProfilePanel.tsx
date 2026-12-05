"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { useRefreshAccount } from "@/hooks/api/useRefreshAccount";
import { useUpdateProfile } from "@/hooks/api/useUpdateProfile";
import { handleApiError } from "@/lib/api/errorHandler";
import { applyServerFieldErrors } from "@/lib/api/formErrors";
import {
  profileSchema,
  type ProfileFormValues,
} from "@/lib/validations/account";
import { formatDate } from "@/lib/utils";
import { userLevelLabels, type GetUserByIdResponse } from "@/types/api/account";
import { SettingsField, settingsInputClassName } from "./SettingsField";

type ProfilePanelProps = {
  user: GetUserByIdResponse;
};

export function ProfilePanel({ user }: ProfilePanelProps) {
  const refreshAccount = useRefreshAccount();
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { firstName: user.firstName, lastName: user.lastName },
  });

  const onSubmit = (values: ProfileFormValues) => {
    updateProfile(values, {
      onSuccess: () => {
        toast.success("Profile updated.");
        reset(values);
        refreshAccount();
      },
      onError: (error) => {
        if (
          !applyServerFieldErrors(error, setError, ["firstName", "lastName"])
        ) {
          handleApiError(error);
        }
      },
    });
  };

  const rows = [
    { label: "Account level", value: userLevelLabels[user.level] },
    { label: "Member since", value: formatDate(user.createdAt) },
  ];

  return (
    <DashboardPanel
      title="Profile"
      description="Your name as it appears on your posts."
    >
      <dl className="flex flex-col gap-3 border-b pb-5 text-sm">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between">
            <dt className="text-slate-zero">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <SettingsField
            label="First name"
            htmlFor="profile-first-name"
            error={errors.firstName?.message}
          >
            <input
              id="profile-first-name"
              type="text"
              autoComplete="given-name"
              aria-invalid={!!errors.firstName}
              className={settingsInputClassName}
              {...register("firstName")}
            />
          </SettingsField>

          <SettingsField
            label="Last name"
            htmlFor="profile-last-name"
            error={errors.lastName?.message}
          >
            <input
              id="profile-last-name"
              type="text"
              autoComplete="family-name"
              aria-invalid={!!errors.lastName}
              className={settingsInputClassName}
              {...register("lastName")}
            />
          </SettingsField>
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={!isDirty || isPending}>
            Save changes
          </Button>
        </div>
      </form>
    </DashboardPanel>
  );
}
