"use client";

import { useState } from "react";
import { toast } from "sonner";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { Button } from "@/components/ui/button";
import { useDeleteAccount } from "@/hooks/api/useDeleteAccount";
import { useEndSession } from "@/hooks/useEndSession";
import { UserLevel } from "@/types/api/account";
import { ApiError } from "@/types/api/common";
import { PasswordConfirmDialog } from "./PasswordConfirmDialog";

const OWNER_DELETE_FORBIDDEN_ACTION = "delete_owner_account";

function isOwnerDeleteForbidden(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    error.errorCode === "FORBIDDEN" &&
    error.details?.action === OWNER_DELETE_FORBIDDEN_ACTION
  );
}

type DangerZonePanelProps = {
  level: UserLevel;
};

export function DangerZonePanel({ level }: DangerZonePanelProps) {
  const endSession = useEndSession();
  const { mutate: deleteAccount, isPending } = useDeleteAccount();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const isOwner = level === UserLevel.Owner;

  const handleConfirm = (
    currentPassword: string,
    onError: (error: unknown) => void,
  ) => {
    deleteAccount(
      { currentPassword },
      {
        onSuccess: () => {
          toast.success("Your account has been deleted.");
          endSession();
        },
        onError: (error) => {
          if (isOwnerDeleteForbidden(error)) {
            toast.error("Owner accounts cannot be deleted.");
            setIsDialogOpen(false);
            return;
          }

          onError(error);
        },
      },
    );
  };

  return (
    <DashboardPanel
      title="Danger zone"
      description={
        isOwner
          ? "Owner accounts are protected from deletion."
          : "Deleting your account signs you out on every device and you will no longer be able to sign in."
      }
      className={isOwner ? undefined : "border-red-zero/30"}
      action={
        isOwner ? undefined : (
          <Button variant="destructive" onClick={() => setIsDialogOpen(true)}>
            Delete account
          </Button>
        )
      }
    >
      <p className="text-slate-zero text-sm">
        {isOwner
          ? "Owner accounts cannot be deleted."
          : "You will be asked for your current password to confirm."}
      </p>

      {!isOwner && (
        <PasswordConfirmDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          title="Delete your account?"
          description="This signs you out on every device and blocks future sign-ins. Enter your current password to confirm."
          confirmLabel="Delete account"
          isPending={isPending}
          onConfirm={handleConfirm}
        />
      )}
    </DashboardPanel>
  );
}
