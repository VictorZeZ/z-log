"use client";

import { DashboardPageHeading } from "@/components/pages/dashboard/shared/DashboardPageHeading";
import { useAppSelector } from "@/lib/store/hooks";
import { DangerZonePanel } from "./DangerZonePanel";
import { EmailPanel } from "./EmailPanel";
import { PasswordPanel } from "./PasswordPanel";
import { ProfilePanel } from "./ProfilePanel";
import { TwoFactorPanel } from "./TwoFactorPanel";

export function DashboardSettings() {
  const user = useAppSelector((state) => state.user.data);

  if (!user) {
    return null;
  }

  return (
    <>
      <DashboardPageHeading
        eyebrow="Account"
        title="Settings"
        description="Manage your profile and keep your account secure."
      />

      <div className="flex w-full max-w-3xl flex-col gap-6">
        <ProfilePanel user={user} />
        <EmailPanel
          email={user.email}
          isEmailConfirmed={user.isEmailConfirmed}
        />
        <PasswordPanel />
        <TwoFactorPanel enabled={user.twoFactorEnabled} />
        <DangerZonePanel level={user.level} />
      </div>
    </>
  );
}