import type { UserLevel } from "@/types/api/account";
import type { PagedResult } from "@/types/api/common";
import type { TriStateFilter } from "@/types/api/dashboard";

export type UserSearchResult = {
  id: string;
  fullName: string;
  // Only present for Admin and Owner callers.
  email: string | null;
  level: UserLevel;
  createdAt: string;
  publishedPostsCount: number;
  totalViewCount: number;
};

export type UserSearchResultsPage = PagedResult<UserSearchResult> & {
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type SearchUsersParams = {
  term: string;
  page: number;
  pageSize: number;
};

export type GetUserDetailsResponse = {
  id: string;
  email: string;
  fullName: string;
  level: UserLevel;
  isBanned: boolean;
  isDeleted: boolean;
  isEmailConfirmed: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
  updatedAt: string | null;
};

// Mirrors blog.Domain/Users/Enums/UserSortBy.cs (serialized by name).
export enum UserSortBy {
  Newest = "Newest",
  Oldest = "Oldest",
  HighestLevel = "HighestLevel",
  LowestLevel = "LowestLevel",
}

export const userSortByLabels: Record<UserSortBy, string> = {
  [UserSortBy.Newest]: "Newest",
  [UserSortBy.Oldest]: "Oldest",
  [UserSortBy.HighestLevel]: "Highest level",
  [UserSortBy.LowestLevel]: "Lowest level",
};

// Mirrors the UserFilter enum of the admin users endpoint.
export type UserFilter = "All" | UserLevel;

export type AdminUserResponse = {
  id: string;
  email: string;
  fullName: string;
  level: UserLevel;
  isBanned: boolean;
  isDeleted: boolean;
  isEmailConfirmed: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
  publishedPostsCount: number;
};

export type AdminUsersResult = PagedResult<AdminUserResponse> & {
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type AdminUsersFilters = {
  term: string;
  sortBy: UserSortBy;
  filter: UserFilter;
  banned: TriStateFilter;
  deleted: TriStateFilter;
  emailConfirmed: TriStateFilter;
  twoFactorEnabled: TriStateFilter;
};

export type AdminUsersParams = AdminUsersFilters & {
  page: number;
  pageSize: number;
};

export type BanUserRequest = {
  userId: string;
  isBanned: boolean;
};

export type BanUserResponse = {
  id: string;
  fullName: string;
  isBanned: boolean;
};

export type ChangeUserLevelRequest = {
  userId: string;
  level: UserLevel;
};

export type ChangeUserLevelResponse = {
  id: string;
  fullName: string;
  level: UserLevel;
};