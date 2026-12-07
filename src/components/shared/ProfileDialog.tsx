"use client";

import Link from "next/link";
import { LogOut, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLogoutSession } from "@/hooks/useLogoutSession";
import { useAppSelector } from "@/lib/store/hooks";
import { cn, formatDate } from "@/lib/utils";
import { userLevelLabels } from "@/types/api/account";

const SETTINGS_HREF = "/dashboard/settings";

const toneClassNames = {
  positive: "bg-emerald-zero/15 text-emerald-zero",
  neutral: "bg-slate-one text-slate-zero",
};

type ProfileRow = {
  label: string;
  value: string;
  tone?: keyof typeof toneClassNames;
};

type ProfileDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProfileDialog({ open, onOpenChange }: ProfileDialogProps) {
  const user = useAppSelector((state) => state.user.data);
  const { logout, isLoggingOut } = useLogoutSession();

  if (!user) {
    return null;
  }

  const rows: ProfileRow[] = [
    { label: "Account level", value: userLevelLabels[user.level] },
    { label: "Member since", value: formatDate(user.createdAt) },
    {
      label: "Email status",
      value: user.isEmailConfirmed ? "Confirmed" : "Unconfirmed",
      tone: user.isEmailConfirmed ? "positive" : "neutral",
    },
    {
      label: "Two-factor",
      value: user.twoFactorEnabled ? "Enabled" : "Disabled",
      tone: user.twoFactorEnabled ? "positive" : "neutral",
    },
  ];

  const handleLogout = () => {
    onOpenChange(false);
    logout();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="pe-8">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="bg-indigo-zero/15 text-indigo-zero font-space-grotesk flex size-14 shrink-0 items-center justify-center rounded-full text-xl font-bold select-none"
            >
              {user.fullName.charAt(0).toUpperCase()}
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <DialogTitle className="font-space-grotesk text-lg font-bold wrap-break-word">
                {user.fullName}
              </DialogTitle>
              <DialogDescription className="wrap-break-word">
                {user.email}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <dl className="flex flex-col gap-3 border-y py-4 text-sm">
          {rows.map(({ label, value, tone }) => (
            <div key={label} className="flex items-center justify-between">
              <dt className="text-slate-zero">{label}</dt>
              <dd
                className={cn(
                  "font-medium",
                  tone &&
                    cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold",
                      toneClassNames[tone],
                    ),
                )}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <DialogFooter>
          <Button
            type="button"
            variant="destructive"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut size={16} />
            Logout
          </Button>
          <Button asChild>
            <Link href={SETTINGS_HREF} onClick={() => onOpenChange(false)}>
              <Pencil size={16} />
              Edit profile
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
