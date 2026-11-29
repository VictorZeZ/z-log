"use client";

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
import type { AdminUserResponse } from "@/types/api/user";

type BanUserDialogProps = {
  user: AdminUserResponse | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

export function BanUserDialog({
  user,
  onOpenChange,
  onConfirm,
}: BanUserDialogProps) {
  const isUnban = user?.isBanned ?? false;

  return (
    <AlertDialog open={user !== null} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isUnban ? "Unban this user?" : "Ban this user?"}
          </AlertDialogTitle>
          <AlertDialogDescription className="wrap-break-word">
            {user?.fullName}{" "}
            {isUnban
              ? "will be able to sign in and use their account again."
              : "will be blocked from signing in and using their account. You can unban them later."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant={isUnban ? "default" : "destructive"}
            onClick={onConfirm}
          >
            {isUnban ? "Unban" : "Ban"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
