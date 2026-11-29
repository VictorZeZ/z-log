import { UserLevel } from "@/types/api/account";
import type { AdminUserResponse } from "@/types/api/user";

export type UserViewer = {
  id: string;
  level: UserLevel;
};

export type UserPermissions = {
  canToggleBan: boolean;
  canChangeLevel: boolean;
  levelOptions: UserLevel[];
};

const ASSIGNABLE_LEVELS: Partial<Record<UserLevel, UserLevel[]>> = {
  [UserLevel.Owner]: [UserLevel.Normal, UserLevel.Author, UserLevel.Admin],
  [UserLevel.Admin]: [UserLevel.Normal, UserLevel.Author],
};

// Mirrors the backend rules: nobody acts on themselves or on the Owner, only
// the Owner acts on Admins, deleted users cannot be changed, banned users
// cannot change level, and the Owner level is never assignable.
export function getUserPermissions(
  user: AdminUserResponse,
  viewer: UserViewer,
): UserPermissions {
  const assignableLevels = ASSIGNABLE_LEVELS[viewer.level] ?? [];
  const isOutranked =
    user.level === UserLevel.Owner ||
    (user.level === UserLevel.Admin && viewer.level !== UserLevel.Owner);
  const isManageable =
    assignableLevels.length > 0 &&
    user.id !== viewer.id &&
    !isOutranked &&
    !user.isDeleted;

  const levelOptions =
    isManageable && !user.isBanned
      ? assignableLevels.filter((level) => level !== user.level)
      : [];

  return {
    canToggleBan: isManageable,
    canChangeLevel: levelOptions.length > 0,
    levelOptions,
  };
}
