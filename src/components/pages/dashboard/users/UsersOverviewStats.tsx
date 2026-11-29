"use client";

import { Ban, Trash2, UserCheck, Users } from "lucide-react";
import {
  DashboardStatCard,
  type DashboardStatCardProps,
} from "@/components/pages/dashboard/shared/DashboardStatCard";
import { useUsersReport } from "@/hooks/api/useUsersReport";
import { MAX_REPORT_RANGE_DAYS } from "@/lib/api/dashboard";
import type { UserOverviewResponse } from "@/types/api/dashboard";

type UsersOverviewStatsProps = {
  counts: UserOverviewResponse;
};

function lastDaysLabel(count: number): string {
  return `${count.toLocaleString()} in the last ${MAX_REPORT_RANGE_DAYS} days`;
}

export function UsersOverviewStats({ counts }: UsersOverviewStatsProps) {
  const { data: report } = useUsersReport(true, MAX_REPORT_RANGE_DAYS);

  const stats: DashboardStatCardProps[] = [
    {
      label: "Total users",
      value: counts.totalCount,
      icon: Users,
      series: report?.days.map((day) => day.registeredCount),
      footer: report && lastDaysLabel(report.registeredCount),
    },
    {
      label: "Active users",
      value: counts.activeCount,
      icon: UserCheck,
      footer: "Active accounts",
    },
    {
      label: "Banned",
      value: counts.bannedCount,
      icon: Ban,
      footer: "Blocked from signing in",
    },
    {
      label: "Deleted",
      value: counts.deletedCount,
      icon: Trash2,
      footer: "Soft-deleted accounts",
    },
  ];

  return (
    <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <DashboardStatCard key={stat.label} {...stat} />
      ))}
    </section>
  );
}
