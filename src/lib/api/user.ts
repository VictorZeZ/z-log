import { apiClient } from "@/lib/api/client";
import type {
  AdminUsersParams,
  AdminUsersResult,
  BanUserRequest,
  BanUserResponse,
  ChangeUserLevelRequest,
  ChangeUserLevelResponse,
  GetUserDetailsResponse,
  SearchUsersParams,
  UserSearchResultsPage,
} from "@/types/api/user";

export async function searchUsers({
  term,
  page,
  pageSize,
}: SearchUsersParams): Promise<UserSearchResultsPage> {
  const params = new URLSearchParams({
    term,
    page: String(page),
    pageSize: String(pageSize),
  });

  return apiClient<UserSearchResultsPage>(
    `/users/search?${params.toString()}`,
    { method: "GET" },
  );
}

export async function getUserDetails(
  userId: string,
): Promise<GetUserDetailsResponse> {
  return apiClient<GetUserDetailsResponse>(
    `/admin/users/${encodeURIComponent(userId)}`,
    { method: "GET" },
  );
}

export async function getAdminUsers({
  term,
  sortBy,
  filter,
  banned,
  deleted,
  emailConfirmed,
  twoFactorEnabled,
  page,
  pageSize,
}: AdminUsersParams): Promise<AdminUsersResult> {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
    sortBy,
    filter,
    banned,
    deleted,
    emailConfirmed,
    twoFactorEnabled,
  });
  if (term) {
    params.set("term", term);
  }

  return apiClient<AdminUsersResult>(`/admin/users?${params.toString()}`, {
    method: "GET",
  });
}

export async function banUser({
  userId,
  isBanned,
}: BanUserRequest): Promise<BanUserResponse> {
  return apiClient<BanUserResponse>(
    `/admin/users/${encodeURIComponent(userId)}/ban`,
    {
      method: "PUT",
      body: { isBanned },
    },
  );
}

export async function changeUserLevel({
  userId,
  level,
}: ChangeUserLevelRequest): Promise<ChangeUserLevelResponse> {
  return apiClient<ChangeUserLevelResponse>(
    `/admin/users/${encodeURIComponent(userId)}/level`,
    {
      method: "PUT",
      body: { level },
    },
  );
}
