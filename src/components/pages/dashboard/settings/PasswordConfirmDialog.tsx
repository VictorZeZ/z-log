"use client";

import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { handleApiError } from "@/lib/api/errorHandler";
import { applyServerFieldErrors } from "@/lib/api/formErrors";
import {
  confirmPasswordSchema,
  type ConfirmPasswordFormValues,
} from "@/lib/validations/account";
import { SettingsField } from "./SettingsField";

type PasswordConfirmFormProps = {
  title: string;
  description: string;
  confirmLabel: string;
  isPending: boolean;
  onConfirm: (
    currentPassword: string,
    onError: (error: unknown) => void,
  ) => void;
  onCancel: () => void;
};

function PasswordConfirmForm({
  title,
  description,
  confirmLabel,
  isPending,
  onConfirm,
  onCancel,
}: PasswordConfirmFormProps) {
  const inputId = useId();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ConfirmPasswordFormValues>({
    resolver: zodResolver(confirmPasswordSchema),
    defaultValues: { currentPassword: "" },
  });

  const handleError = (error: unknown) => {
    if (!applyServerFieldErrors(error, setError, ["currentPassword"])) {
      handleApiError(error);
    }
  };

  const onSubmit = ({ currentPassword }: ConfirmPasswordFormValues) =>
    onConfirm(currentPassword, handleError);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
      noValidate
    >
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>

      <SettingsField
        label="Current password"
        htmlFor={inputId}
        error={errors.currentPassword?.message}
      >
        <PasswordInput
          id={inputId}
          autoFocus
          autoComplete="current-password"
          aria-invalid={!!errors.currentPassword}
          {...register("currentPassword")}
        />
      </SettingsField>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="destructive" disabled={isPending}>
          {confirmLabel}
        </Button>
      </DialogFooter>
    </form>
  );
}

type PasswordConfirmDialogProps = Omit<PasswordConfirmFormProps, "onCancel"> & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PasswordConfirmDialog({
  open,
  onOpenChange,
  ...formProps
}: PasswordConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <PasswordConfirmForm
          {...formProps}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
