"use client";

import { useState } from "react";
import { Shimmer } from "@shimmer-from-structure/react";
import { DashboardError } from "@/components/pages/dashboard/shared/DashboardError";
import { DashboardPageHeading } from "@/components/pages/dashboard/shared/DashboardPageHeading";
import { DASHBOARD_PANEL_GRID_CLASS_NAME } from "@/components/pages/dashboard/shared/layout";
import { PostsActivityChart } from "@/components/pages/dashboard/shared/PostsActivityChart";
import { PostsDistribution } from "@/components/pages/dashboard/shared/PostsDistribution";
import { UsersActivityChart } from "@/components/pages/dashboard/shared/UsersActivityChart";
import { UsersDistribution } from "@/components/pages/dashboard/shared/UsersDistribution";
import { useDashboardOverview } from "@/hooks/api/useDashboardOverview";
import { MAX_REPORT_RANGE_DAYS } from "@/lib/api/dashboard";
import { AnalyticsOverviewStats } from "./AnalyticsOverviewStats";
import { AudiencePanel } from "./AudiencePanel";
import { TopPostsPanel } from "./TopPostsPanel";

function AnalyticsSkeleton() {
  return (
    <Shimmer loading>
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="bg-muted h-36 rounded-3xl" />
          ))}
        </div>
        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <div className="bg-muted h-96 rounded-3xl" />
          <div className="bg-muted h-96 rounded-3xl" />
        </div>
        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <div className="bg-muted h-96 rounded-3xl" />
          <div className="bg-muted h-96 rounded-3xl" />
        </div>
        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <div className="bg-muted h-80 rounded-3xl" />
          <div className="bg-muted h-80 rounded-3xl" />
        </div>
      </div>
    </Shimmer>
  );
}

export function DashboardAnalytics() {
  const overview = useDashboardOverview(true);
  const [days, setDays] = useState(MAX_REPORT_RANGE_DAYS);

  const renderBody = () => {
    if (overview.isLoading) {
      return <AnalyticsSkeleton />;
    }

    const site = overview.data?.site;

    if (!site) {
      return (
        <DashboardError
          title="Couldn't load analytics"
          onRetry={() => overview.refetch()}
        />
      );
    }

    return (
      <>
        <AnalyticsOverviewStats
          posts={site.posts}
          users={site.users}
          days={days}
        />

        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <UsersActivityChart days={days} onDaysChange={setDays} />
          <UsersDistribution levels={site.users.levels} />
        </div>

        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <PostsActivityChart days={days} onDaysChange={setDays} />
          <PostsDistribution counts={site.posts} />
        </div>

        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <TopPostsPanel />
          <AudiencePanel users={site.users} />
        </div>
      </>
    );
  };

  return (
    <>
      <DashboardPageHeading
        eyebrow="Administration"
        title="Analytics"
        description="Understand how your audience and content perform across the site."
      />

      {renderBody()}
    </>
  );
}
