"use client";

import { Shimmer } from "@shimmer-from-structure/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePendingEmailChange } from "@/hooks/api/usePendingEmailChange";
import { EmailChangeCodeStep } from "./EmailChangeCodeStep";
import { EmailChangeRequestForm } from "./EmailChangeRequestForm";

type EmailChangeContentProps = {
  onClose: () => void;
};

function EmailChangeContent({ onClose }: EmailChangeContentProps) {
  const {
    data: pending,
    isLoading,
    isError,
    refetch,
  } = usePendingEmailChange();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <DialogHeader>
          <DialogTitle>Change email address</DialogTitle>
          <DialogDescription>
            Checking for an existing request…
          </DialogDescription>
        </DialogHeader>
        <Shimmer loading>
          <div className="bg-muted h-10 w-full rounded-md" />
        </Shimmer>
      </div>
    );
  }

  if (isError || pending === undefined) {
    return (
      <div className="flex flex-col gap-6">
        <DialogHeader>
          <DialogTitle>Change email address</DialogTitle>
          <DialogDescription>
            Couldn&apos;t load the status of your email change.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </DialogFooter>
      </div>
    );
  }

  if (pending === null) {
    return <EmailChangeRequestForm onClose={onClose} />;
  }

  return (
    <EmailChangeCodeStep
      key={pending.purpose}
      pending={pending}
      onClose={onClose}
    />
  );
}

type EmailChangeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function EmailChangeDialog({
  open,
  onOpenChange,
}: EmailChangeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <EmailChangeContent onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
