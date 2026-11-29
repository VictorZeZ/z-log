"use client";

import { Eye, FileText, Users } from "lucide-react";
import {
  DashboardStatCard,
  type DashboardStatCardProps,
} from "@/components/pages/dashboard/shared/DashboardStatCard";
import { usePostsReport } from "@/hooks/api/usePostsReport";
import { useUsersReport } from "@/hooks/api/useUsersReport";
import type {
  PostOverviewResponse,
  UserOverviewResponse,
} from "@/types/api/dashboard";

type AnalyticsOverviewStatsProps = {
  posts: PostOverviewResponse;
  users: UserOverviewResponse;
  days: number;
};

export function AnalyticsOverviewStats({
  posts,
  users,
  days,
}: AnalyticsOverviewStatsProps) {
  const postsReport = usePostsReport(true, days);
  const usersReport = useUsersReport(true, days);

  // placeholderData keeps the previous range's report while the new one loads.
  const postsData = postsReport.isPlaceholderData
    ? undefined
    : postsReport.data;
  const usersData = usersReport.isPlaceholderData
    ? undefined
    : usersReport.data;

  const rangeLabel = (count: number) =>
    `${count.toLocaleString()} in the last ${days} days`;

  const stats: DashboardStatCardProps[] = [
    {
      label: "Total views",
      value: posts.totalViewCount,
      icon: Eye,
      footer: "All time",
    },
    {
      label: "Total users",
      value: users.totalCount,
      icon: Users,
      series: usersData?.days.map((day) => day.registeredCount),
      footer: usersData && rangeLabel(usersData.registeredCount),
    },
    {
      label: "Published posts",
      value: posts.publishedCount,
      icon: FileText,
      series: postsData?.days.map((day) => day.publishedCount),
      footer: postsData && rangeLabel(postsData.statusTotals.publishedCount),
    },
  ];

  return (
    <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <DashboardStatCard key={stat.label} {...stat} />
      ))}
    </section>
  );
}
