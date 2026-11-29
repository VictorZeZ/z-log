"use client";

import Link from "next/link";
import { Shimmer } from "@shimmer-from-structure/react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { useTopPosts } from "@/hooks/api/useTopPosts";
import { cn, formatDate } from "@/lib/utils";

const TOP_POSTS_SIZE = 5;

const headClassName =
  "text-slate-zero text-xs font-bold tracking-wider uppercase";

export function TopPostsPanel() {
  const { data, isLoading, isError, refetch } = useTopPosts(TOP_POSTS_SIZE);

  const renderContent = () => {
    if (isLoading) {
      return (
        <Shimmer loading>
          <div className="flex flex-col gap-3">
            {Array.from({ length: TOP_POSTS_SIZE }).map((_, index) => (
              <div key={index} className="bg-muted h-10 w-full rounded" />
            ))}
          </div>
        </Shimmer>
      );
    }

    if (isError || !data) {
      return (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <p className="text-slate-zero text-sm">
            Couldn&apos;t load top posts.
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      );
    }

    if (data.items.length === 0) {
      return (
        <p className="text-slate-zero py-10 text-center text-sm">
          No published posts yet.
        </p>
      );
    }

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={headClassName}>Post</TableHead>
            <TableHead className={headClassName}>Author</TableHead>
            <TableHead className={headClassName}>Category</TableHead>
            <TableHead className={cn(headClassName, "text-right")}>
              Views
            </TableHead>
            <TableHead className={headClassName}>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.items.map((post) => (
            <TableRow key={post.id}>
              <TableCell className="max-w-64">
                <Link
                  href={`/post/${post.slug}`}
                  className="flex flex-col gap-0.5"
                >
                  <span className="truncate font-medium">{post.title}</span>
                  <span className="text-slate-zero truncate text-xs">
                    /{post.slug}
                  </span>
                </Link>
              </TableCell>
              <TableCell>{post.authorFullName}</TableCell>
              <TableCell>{post.categoryName}</TableCell>
              <TableCell className="text-right">
                {post.viewCount.toLocaleString()}
              </TableCell>
              <TableCell>{formatDate(post.createdAt)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  };

  return (
    <DashboardPanel
      title="Top posts"
      description="Most viewed published posts of all time."
    >
      {renderContent()}
    </DashboardPanel>
  );
}
