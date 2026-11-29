"use client";

import { useEffect } from "react";
import { Shimmer } from "@shimmer-from-structure/react";
import { SearchPagination } from "@/components/pages/search/SearchPagination";
import { Button } from "@/components/ui/button";
import { useAdminUsers } from "@/hooks/api/useAdminUsers";
import { useUsersListParams } from "@/hooks/api/useUsersListParams";
import { getErrorMessage } from "@/lib/api/errorMessages";
import { cn } from "@/lib/utils";
import { ApiError } from "@/types/api/common";
import type { AdminUserResponse } from "@/types/api/user";
import { UsersTable } from "./UsersTable";
import { UsersToolbar } from "./UsersToolbar";
import type { UserViewer } from "./userPermissions";

const PAGE_SIZE = 10;
const SKELETON_COUNT = 5;

const buildHref = () => "#";

type UsersListProps = {
  viewer: UserViewer;
  busyUserId?: string;
  onToggleBan: (user: AdminUserResponse) => void;
  onChangeLevel: (user: AdminUserResponse) => void;
};

export function UsersList({
  viewer,
  busyUserId,
  onToggleBan,
  onChangeLevel,
}: UsersListProps) {
  const { state, setFilters, setPage } = useUsersListParams();
  const { term, filter, banned, deleted, emailConfirmed, twoFactorEnabled } =
    state;
  const { page } = state;
  const hasActiveFilters =
    term !== "" ||
    filter !== "All" ||
    banned !== "All" ||
    deleted !== "No" ||
    emailConfirmed !== "All" ||
    twoFactorEnabled !== "All";

  const { data, isLoading, isFetching, isPlaceholderData, error, refetch } =
    useAdminUsers({ ...state, pageSize: PAGE_SIZE });

  useEffect(() => {
    if (!data || isPlaceholderData) return;

    if (data.totalPages > 0 && page > data.totalPages) {
      setPage(data.totalPages);
    }
  }, [data, isPlaceholderData, page, setPage]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <Shimmer loading>
          <div className="bg-slate-two flex flex-col gap-3 rounded-3xl border p-3 shadow-md">
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <div key={index} className="bg-muted h-12 w-full rounded" />
            ))}
          </div>
        </Shimmer>
      );
    }

    if (!data) {
      return (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <p className="text-slate-zero text-sm">
            {error instanceof ApiError
              ? getErrorMessage(error)
              : "Couldn't load users."}
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      );
    }

    if (data.items.length === 0) {
      return (
        <p className="text-slate-zero py-16 text-center text-sm">
          {hasActiveFilters ? "No users match these filters." : "No users yet."}
        </p>
      );
    }

    const firstItem = (data.page - 1) * data.pageSize + 1;
    const lastItem = firstItem + data.items.length - 1;

    return (
      <>
        {term && !isPlaceholderData && (
          <p
            className="text-slate-zero text-sm wrap-break-word"
            aria-live="polite"
          >
            {data.totalCount.toLocaleString()} result
            {data.totalCount === 1 ? "" : "s"} for &quot;{term}&quot;
          </p>
        )}

        <div
          aria-busy={isFetching}
          className={cn(
            "bg-slate-two rounded-3xl border px-3 shadow-md duration-200",
            isFetching && "opacity-60",
          )}
        >
          <UsersTable
            users={data.items}
            viewer={viewer}
            busyUserId={busyUserId}
            onToggleBan={onToggleBan}
            onChangeLevel={onChangeLevel}
          />
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="text-slate-zero text-xs">
            Showing {firstItem.toLocaleString()}–{lastItem.toLocaleString()} of{" "}
            {data.totalCount.toLocaleString()} users
          </p>

          {data.totalPages > 1 && (
            <SearchPagination
              page={data.page}
              totalPages={data.totalPages}
              hasPreviousPage={data.hasPreviousPage}
              hasNextPage={data.hasNextPage}
              buildHref={buildHref}
              onPageChange={setPage}
            />
          )}
        </div>
      </>
    );
  };

  return (
    <section className="flex w-full flex-col gap-4">
      <UsersToolbar filters={state} onChange={setFilters} />
      {renderContent()}
    </section>
  );
}
