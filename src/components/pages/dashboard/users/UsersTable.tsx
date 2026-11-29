import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn, formatDate } from "@/lib/utils";
import { UserLevel, userLevelLabels } from "@/types/api/account";
import type { AdminUserResponse } from "@/types/api/user";
import { UserRowActions } from "./UserRowActions";
import { getUserPermissions, type UserViewer } from "./userPermissions";

const headClassName =
  "text-slate-zero text-xs font-bold tracking-wider uppercase";

const levelPillClassNames: Record<UserLevel, string> = {
  [UserLevel.Normal]: "bg-slate-one text-slate-zero",
  [UserLevel.Author]: "bg-blue-zero/15 text-blue-zero",
  [UserLevel.Admin]: "bg-indigo-zero/15 text-indigo-zero",
  [UserLevel.Owner]: "bg-amber-zero/15 text-amber-zero",
};

function getStatus(user: AdminUserResponse): {
  label: string;
  className: string;
} {
  if (user.isDeleted) {
    return { label: "Deleted", className: "bg-red-zero/15 text-red-zero" };
  }
  if (user.isBanned) {
    return { label: "Banned", className: "bg-amber-zero/15 text-amber-zero" };
  }
  return {
    label: "Active",
    className: "bg-emerald-zero/15 text-emerald-zero",
  };
}

type UsersTableProps = {
  users: AdminUserResponse[];
  viewer: UserViewer;
  busyUserId?: string;
  onToggleBan: (user: AdminUserResponse) => void;
  onChangeLevel: (user: AdminUserResponse) => void;
};

export function UsersTable({
  users,
  viewer,
  busyUserId,
  onToggleBan,
  onChangeLevel,
}: UsersTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className={headClassName}>User</TableHead>
          <TableHead className={headClassName}>Level</TableHead>
          <TableHead className={headClassName}>Status</TableHead>
          <TableHead className={headClassName}>Security</TableHead>
          <TableHead className={cn(headClassName, "text-right")}>
            Posts
          </TableHead>
          <TableHead className={headClassName}>Joined</TableHead>
          <TableHead className="w-12">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => {
          const status = getStatus(user);

          return (
            <TableRow
              key={user.id}
              className={cn(
                "duration-150",
                busyUserId === user.id && "opacity-60",
              )}
            >
              <TableCell className="max-w-64">
                <div className="flex items-center gap-3">
                  <span className="bg-indigo-zero/15 text-indigo-zero flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                    {user.fullName.charAt(0).toUpperCase()}
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate font-medium">
                      {user.fullName}
                    </span>
                    <span className="text-slate-zero truncate text-xs">
                      {user.email}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold",
                    levelPillClassNames[user.level],
                  )}
                >
                  {userLevelLabels[user.level]}
                </span>
              </TableCell>
              <TableCell>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold",
                    status.className,
                  )}
                >
                  {status.label}
                </span>
              </TableCell>
              <TableCell>
                <div className="text-slate-zero flex flex-col gap-0.5 text-xs">
                  <span>
                    {user.isEmailConfirmed
                      ? "Email confirmed"
                      : "Email unconfirmed"}
                  </span>
                  <span>
                    {user.twoFactorEnabled ? "2FA enabled" : "2FA disabled"}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                {user.publishedPostsCount.toLocaleString()}
              </TableCell>
              <TableCell>{formatDate(user.createdAt)}</TableCell>
              <TableCell>
                <UserRowActions
                  user={user}
                  permissions={getUserPermissions(user, viewer)}
                  isBusy={busyUserId === user.id}
                  onToggleBan={onToggleBan}
                  onChangeLevel={onChangeLevel}
                />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
