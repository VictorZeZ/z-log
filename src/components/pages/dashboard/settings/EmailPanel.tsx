"use client";

import { useState } from "react";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EmailChangeDialog } from "./EmailChangeDialog";

type EmailPanelProps = {
  email: string;
  isEmailConfirmed: boolean;
};

export function EmailPanel({ email, isEmailConfirmed }: EmailPanelProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <DashboardPanel
      title="Email address"
      description="Used to sign in and to receive verification codes."
      action={
        <Button
          variant="outline"
          onClick={() => setIsDialogOpen(true)}
          disabled={!isEmailConfirmed}
        >
          Change email
        </Button>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium wrap-break-word">{email}</span>
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-semibold",
            isEmailConfirmed
              ? "bg-emerald-zero/15 text-emerald-zero"
              : "bg-slate-one text-slate-zero",
          )}
        >
          {isEmailConfirmed ? "Confirmed" : "Unconfirmed"}
        </span>
      </div>

      <EmailChangeDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </DashboardPanel>
  );
}
