"use client";

import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { userLevelLabels, type UserLevel } from "@/types/api/account";
import type { AdminUserResponse } from "@/types/api/user";
import { getUserPermissions, type UserViewer } from "./userPermissions";

type ChangeUserLevelContentProps = {
  user: AdminUserResponse;
  viewer: UserViewer;
  onConfirm: (level: UserLevel) => void;
};

function ChangeUserLevelContent({
  user,
  viewer,
  onConfirm,
}: ChangeUserLevelContentProps) {
  const { levelOptions } = getUserPermissions(user, viewer);
  const [level, setLevel] = useState<UserLevel>(levelOptions[0]);

  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>Change user level</AlertDialogTitle>
        <AlertDialogDescription className="wrap-break-word">
          Choose a new level for {user.fullName}. Their current level is{" "}
          {userLevelLabels[user.level]}.
        </AlertDialogDescription>
      </AlertDialogHeader>

      <Select
        value={level}
        onValueChange={(value) => setLevel(value as UserLevel)}
      >
        <SelectTrigger className="w-full" aria-label="New level">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {levelOptions.map((option) => (
            <SelectItem key={option} value={option}>
              {userLevelLabels[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={() => onConfirm(level)}>
          Change level
        </AlertDialogAction>
      </AlertDialogFooter>
    </>
  );
}

type ChangeUserLevelDialogProps = {
  user: AdminUserResponse | null;
  viewer: UserViewer;
  onOpenChange: (open: boolean) => void;
  onConfirm: (level: UserLevel) => void;
};

export function ChangeUserLevelDialog({
  user,
  viewer,
  onOpenChange,
  onConfirm,
}: ChangeUserLevelDialogProps) {
  return (
    <AlertDialog open={user !== null} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        {user !== null && (
          <ChangeUserLevelContent
            user={user}
            viewer={viewer}
            onConfirm={onConfirm}
          />
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
