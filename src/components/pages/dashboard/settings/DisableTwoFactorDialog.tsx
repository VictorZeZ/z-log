"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRefreshAccount } from "@/hooks/api/useRefreshAccount";
import { useSetTwoFactor } from "@/hooks/api/useSetTwoFactor";
import { handleApiError } from "@/lib/api/errorHandler";
import { applyServerFieldErrors } from "@/lib/api/formErrors";
import {
  disableTwoFactorSchema,
  type DisableTwoFactorFormValues,
} from "@/lib/validations/account";
import { SettingsField } from "./SettingsField";

type DisableTwoFactorFormProps = {
  onDone: () => void;
};

function DisableTwoFactorForm({ onDone }: DisableTwoFactorFormProps) {
  const refreshAccount = useRefreshAccount();
  const { mutate: setTwoFactor, isPending } = useSetTwoFactor();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<DisableTwoFactorFormValues>({
    resolver: zodResolver(disableTwoFactorSchema),
    defaultValues: { currentPassword: "" },
  });

  const onSubmit = ({ currentPassword }: DisableTwoFactorFormValues) => {
    setTwoFactor(
      { twoFactor: false, currentPassword },
      {
        onSuccess: () => {
          toast.success("Two-factor authentication disabled.");
          refreshAccount();
          onDone();
        },
        onError: (error) => {
          if (!applyServerFieldErrors(error, setError, ["currentPassword"])) {
            handleApiError(error);
          }
        },
      },
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
      noValidate
    >
      <DialogHeader>
        <DialogTitle>Disable two-factor authentication?</DialogTitle>
        <DialogDescription>
          Your account will be protected by your password only. Enter your
          current password to confirm.
        </DialogDescription>
      </DialogHeader>

      <SettingsField
        label="Current password"
        htmlFor="disable-two-factor-password"
        error={errors.currentPassword?.message}
      >
        <PasswordInput
          id="disable-two-factor-password"
          autoFocus
          autoComplete="current-password"
          aria-invalid={!!errors.currentPassword}
          {...register("currentPassword")}
        />
      </SettingsField>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" variant="destructive" disabled={isPending}>
          Disable
        </Button>
      </DialogFooter>
    </form>
  );
}

type DisableTwoFactorDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DisableTwoFactorDialog({
  open,
  onOpenChange,
}: DisableTwoFactorDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DisableTwoFactorForm onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
