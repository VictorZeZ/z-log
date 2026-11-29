"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Shimmer } from "@shimmer-from-structure/react";
import { toast } from "sonner";
import { DashboardError } from "@/components/pages/dashboard/shared/DashboardError";
import { DashboardPageHeading } from "@/components/pages/dashboard/shared/DashboardPageHeading";
import { DASHBOARD_PANEL_GRID_CLASS_NAME } from "@/components/pages/dashboard/shared/layout";
import { UsersActivityChart } from "@/components/pages/dashboard/shared/UsersActivityChart";
import { UsersDistribution } from "@/components/pages/dashboard/shared/UsersDistribution";
import { useBanUser } from "@/hooks/api/useBanUser";
import { useChangeUserLevel } from "@/hooks/api/useChangeUserLevel";
import {
  dashboardQueryKey,
  useDashboardOverview,
} from "@/hooks/api/useDashboardOverview";
import { usersQueryKey } from "@/hooks/api/useSearchUsers";
import { handleApiError } from "@/lib/api/errorHandler";
import { MAX_REPORT_RANGE_DAYS } from "@/lib/api/dashboard";
import type { UserLevel } from "@/types/api/account";
import type { AdminUserResponse } from "@/types/api/user";
import { BanUserDialog } from "./BanUserDialog";
import { ChangeUserLevelDialog } from "./ChangeUserLevelDialog";
import { UsersList } from "./UsersList";
import { UsersOverviewStats } from "./UsersOverviewStats";

function UsersSummarySkeleton() {
  return (
    <Shimmer loading>
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-muted h-36 rounded-3xl" />
          ))}
        </div>
        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <div className="bg-muted h-96 rounded-3xl" />
          <div className="bg-muted h-96 rounded-3xl" />
        </div>
        <div className="bg-muted h-96 rounded-3xl" />
      </div>
    </Shimmer>
  );
}

export function DashboardUsers() {
  const queryClient = useQueryClient();
  const overview = useDashboardOverview(true);
  const {
    mutate: banUser,
    isPending: isBanning,
    variables: banVariables,
  } = useBanUser();
  const {
    mutate: changeLevel,
    isPending: isChangingLevel,
    variables: levelVariables,
  } = useChangeUserLevel();

  const [days, setDays] = useState(MAX_REPORT_RANGE_DAYS);
  const [userToBan, setUserToBan] = useState<AdminUserResponse | null>(null);
  const [userToChangeLevel, setUserToChangeLevel] =
    useState<AdminUserResponse | null>(null);

  const busyUserId = isBanning
    ? banVariables?.userId
    : isChangingLevel
      ? levelVariables?.userId
      : undefined;

  const refreshUsers = () => {
    queryClient.invalidateQueries({ queryKey: usersQueryKey });
    queryClient.invalidateQueries({ queryKey: dashboardQueryKey });
  };

  const handleConfirmBan = () => {
    if (!userToBan) return;

    const { id, isBanned } = userToBan;

    banUser(
      { userId: id, isBanned: !isBanned },
      {
        onSuccess: () =>
          toast.success(isBanned ? "User unbanned." : "User banned."),
        onError: handleApiError,
        onSettled: refreshUsers,
      },
    );
  };

  const handleConfirmLevelChange = (level: UserLevel) => {
    if (!userToChangeLevel) return;

    changeLevel(
      { userId: userToChangeLevel.id, level },
      {
        onSuccess: () => toast.success("User level updated."),
        onError: handleApiError,
        onSettled: refreshUsers,
      },
    );
  };

  const renderBody = () => {
    if (overview.isLoading) {
      return <UsersSummarySkeleton />;
    }

    const { data } = overview;

    if (!data?.site) {
      return (
        <DashboardError
          title="Couldn't load user totals"
          onRetry={() => overview.refetch()}
        />
      );
    }

    const { profile } = data;
    const { users } = data.site;

    return (
      <>
        <UsersOverviewStats counts={users} />

        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <UsersActivityChart days={days} onDaysChange={setDays} />
          <UsersDistribution levels={users.levels} />
        </div>

        <UsersList
          viewer={profile}
          busyUserId={busyUserId}
          onToggleBan={setUserToBan}
          onChangeLevel={setUserToChangeLevel}
        />

        <BanUserDialog
          user={userToBan}
          onOpenChange={(open) => !open && setUserToBan(null)}
          onConfirm={handleConfirmBan}
        />

        <ChangeUserLevelDialog
          user={userToChangeLevel}
          viewer={profile}
          onOpenChange={(open) => !open && setUserToChangeLevel(null)}
          onConfirm={handleConfirmLevelChange}
        />
      </>
    );
  };

  return (
    <>
      <DashboardPageHeading
        eyebrow="Administration"
        title="Users"
        description="Review accounts, manage access, and adjust user levels."
      />

      {renderBody()}
    </>
  );
}
