"use client";

import { useState } from "react";
import { toast } from "sonner";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useRefreshAccount } from "@/hooks/api/useRefreshAccount";
import { useSetTwoFactor } from "@/hooks/api/useSetTwoFactor";
import { handleApiError } from "@/lib/api/errorHandler";
import { cn } from "@/lib/utils";
import { PasswordConfirmDialog } from "./PasswordConfirmDialog";

type TwoFactorPanelProps = {
  enabled: boolean;
};

export function TwoFactorPanel({ enabled }: TwoFactorPanelProps) {
  const refreshAccount = useRefreshAccount();
  const { mutate: setTwoFactor, isPending } = useSetTwoFactor();
  const [isEnableOpen, setIsEnableOpen] = useState(false);
  const [isDisableOpen, setIsDisableOpen] = useState(false);

  const handleEnable = () => {
    setTwoFactor(
      { twoFactor: true, currentPassword: "" },
      {
        onSuccess: () => toast.success("Two-factor authentication enabled."),
        onError: handleApiError,
        onSettled: refreshAccount,
      },
    );
  };

  const handleDisable = (
    currentPassword: string,
    onError: (error: unknown) => void,
  ) => {
    setTwoFactor(
      { twoFactor: false, currentPassword },
      {
        onSuccess: () => {
          toast.success("Two-factor authentication disabled.");
          refreshAccount();
          setIsDisableOpen(false);
        },
        onError,
      },
    );
  };

  return (
    <DashboardPanel
      title="Two-factor authentication"
      description="Require a verification code from your email each time you sign in."
      action={
        enabled ? (
          <Button variant="outline" onClick={() => setIsDisableOpen(true)}>
            Disable
          </Button>
        ) : (
          <Button onClick={() => setIsEnableOpen(true)} disabled={isPending}>
            Enable
          </Button>
        )
      }
    >
      <div className="flex items-center gap-3 text-sm">
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-semibold",
            enabled
              ? "bg-emerald-zero/15 text-emerald-zero"
              : "bg-slate-one text-slate-zero",
          )}
        >
          {enabled ? "Enabled" : "Disabled"}
        </span>
        <span className="text-slate-zero">
          {enabled
            ? "Your account is protected with an extra step."
            : "Add an extra layer of protection to your account."}
        </span>
      </div>

      <AlertDialog open={isEnableOpen} onOpenChange={setIsEnableOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Enable two-factor authentication?
            </AlertDialogTitle>
            <AlertDialogDescription>
              A verification code will be emailed to you every time you sign in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleEnable}>Enable</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <PasswordConfirmDialog
        open={isDisableOpen}
        onOpenChange={setIsDisableOpen}
        title="Disable two-factor authentication?"
        description="Your account will be protected by your password only. Enter your current password to confirm."
        confirmLabel="Disable"
        isPending={isPending}
        onConfirm={handleDisable}
      />
    </DashboardPanel>
  );
}
