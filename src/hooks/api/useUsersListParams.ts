"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MAX_USER_TERM_LENGTH } from "@/lib/validations/user";
import { UserLevel } from "@/types/api/account";
import type { TriStateFilter } from "@/types/api/dashboard";
import {
  UserSortBy,
  type AdminUsersFilters,
  type UserFilter,
} from "@/types/api/user";

export type UsersListState = AdminUsersFilters & { page: number };

const SORT_VALUES = Object.values(UserSortBy);
const FILTER_VALUES: UserFilter[] = ["All", ...Object.values(UserLevel)];
const TRI_STATE_VALUES: TriStateFilter[] = ["All", "Yes", "No"];

// Deleted accounts are hidden unless the URL asks for them.
const DEFAULT_DELETED: TriStateFilter = "No";
const DEFAULT_TRI_STATE: TriStateFilter = "All";

function parseSortBy(value: string | null): UserSortBy {
  return SORT_VALUES.find((option) => option === value) ?? UserSortBy.Newest;
}

function parseFilter(value: string | null): UserFilter {
  return FILTER_VALUES.find((option) => option === value) ?? "All";
}

function parseTriState(
  value: string | null,
  fallback: TriStateFilter,
): TriStateFilter {
  return TRI_STATE_VALUES.find((option) => option === value) ?? fallback;
}

function toTriStateParam(
  value: TriStateFilter,
  fallback: TriStateFilter,
): string | null {
  return value === fallback ? null : value;
}

export function useUsersListParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const state = useMemo<UsersListState>(
    () => ({
      term: (searchParams.get("term") ?? "")
        .trim()
        .slice(0, MAX_USER_TERM_LENGTH),
      sortBy: parseSortBy(searchParams.get("sort")),
      filter: parseFilter(searchParams.get("level")),
      banned: parseTriState(searchParams.get("banned"), DEFAULT_TRI_STATE),
      deleted: parseTriState(searchParams.get("deleted"), DEFAULT_DELETED),
      emailConfirmed: parseTriState(
        searchParams.get("emailConfirmed"),
        DEFAULT_TRI_STATE,
      ),
      twoFactorEnabled: parseTriState(
        searchParams.get("twoFactor"),
        DEFAULT_TRI_STATE,
      ),
      page: Math.max(1, Math.floor(Number(searchParams.get("page"))) || 1),
    }),
    [searchParams],
  );

  const replaceParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [searchParams, router, pathname],
  );

  // Any filter change goes back to the first page.
  const setFilters = useCallback(
    (changes: Partial<AdminUsersFilters>) => {
      const updates: Record<string, string | null> = { page: null };

      if (changes.term !== undefined) {
        updates.term = changes.term || null;
      }
      if (changes.sortBy !== undefined) {
        updates.sort =
          changes.sortBy === UserSortBy.Newest ? null : changes.sortBy;
      }
      if (changes.filter !== undefined) {
        updates.level = changes.filter === "All" ? null : changes.filter;
      }
      if (changes.banned !== undefined) {
        updates.banned = toTriStateParam(changes.banned, DEFAULT_TRI_STATE);
      }
      if (changes.deleted !== undefined) {
        updates.deleted = toTriStateParam(changes.deleted, DEFAULT_DELETED);
      }
      if (changes.emailConfirmed !== undefined) {
        updates.emailConfirmed = toTriStateParam(
          changes.emailConfirmed,
          DEFAULT_TRI_STATE,
        );
      }
      if (changes.twoFactorEnabled !== undefined) {
        updates.twoFactor = toTriStateParam(
          changes.twoFactorEnabled,
          DEFAULT_TRI_STATE,
        );
      }

      replaceParams(updates);
    },
    [replaceParams],
  );

  const setPage = useCallback(
    (page: number) => replaceParams({ page: page > 1 ? String(page) : null }),
    [replaceParams],
  );

  return { state, setFilters, setPage };
}
