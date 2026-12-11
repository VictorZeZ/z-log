"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Shimmer } from "@shimmer-from-structure/react";
import { Button } from "@/components/ui/button";
import { DashboardError } from "@/components/pages/dashboard/shared/DashboardError";
import { DashboardPageHeading } from "@/components/pages/dashboard/shared/DashboardPageHeading";
import { DASHBOARD_PANEL_GRID_CLASS_NAME } from "@/components/pages/dashboard/shared/layout";
import { PostsActivityChart } from "@/components/pages/dashboard/shared/PostsActivityChart";
import { PostsDistribution } from "@/components/pages/dashboard/shared/PostsDistribution";
import { useDashboardOverview } from "@/hooks/api/useDashboardOverview";
import { usePostManagement } from "@/hooks/usePostManagement";
import { MAX_REPORT_RANGE_DAYS } from "@/lib/api/dashboard";
import { ChangePostStatusDialog } from "./ChangePostStatusDialog";
import { DeletePostDialog } from "./DeletePostDialog";
import { PostsList } from "./PostsList";
import { PostsOverviewStats } from "./PostsOverviewStats";

function PostsSummarySkeleton() {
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

export function DashboardPosts() {
  const overview = useDashboardOverview(true);
  const {
    busyPostId,
    statusChange,
    postToDelete,
    requestStatusChange,
    requestDelete,
    closeStatusChange,
    closeDelete,
    confirmStatusChange,
    confirmDelete,
    publish,
  } = usePostManagement();

  const [days, setDays] = useState(MAX_REPORT_RANGE_DAYS);

  const renderBody = () => {
    if (overview.isLoading) {
      return <PostsSummarySkeleton />;
    }

    if (!overview.data) {
      return (
        <DashboardError
          title="Couldn't load your posts"
          onRetry={() => overview.refetch()}
        />
      );
    }

    const { profile, myPosts, site } = overview.data;
    const counts = site?.posts ?? myPosts;
    const authorId = site ? undefined : profile.id;

    return (
      <>
        <PostsOverviewStats counts={counts} authorId={authorId} />

        <div className={DASHBOARD_PANEL_GRID_CLASS_NAME}>
          <PostsActivityChart
            authorId={authorId}
            days={days}
            onDaysChange={setDays}
          />
          <PostsDistribution counts={counts} />
        </div>

        <PostsList
          viewer={profile}
          busyPostId={busyPostId}
          onChangeStatus={requestStatusChange}
          onPublish={publish}
          onDelete={requestDelete}
        />
      </>
    );
  };

  return (
    <>
      <DashboardPageHeading
        eyebrow="Content"
        title="Posts"
        description="Manage your content and keep an eye on what is waiting for review."
      >
        <Button asChild>
          <Link href="/posts/create">
            <Plus size={16} />
            New post
          </Link>
        </Button>
      </DashboardPageHeading>

      {renderBody()}

      <ChangePostStatusDialog
        target={statusChange}
        onOpenChange={(open) => !open && closeStatusChange()}
        onConfirm={confirmStatusChange}
      />

      <DeletePostDialog
        post={postToDelete}
        onOpenChange={(open) => !open && closeDelete()}
        onConfirm={confirmDelete}
      />
    </>
  );
}
