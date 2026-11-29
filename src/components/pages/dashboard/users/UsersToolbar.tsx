"use client";

import { useCallback } from "react";
import {
  DashboardPillTabs,
  type DashboardPillOption,
} from "@/components/pages/dashboard/shared/DashboardPillTabs";
import { DashboardSearchInput } from "@/components/pages/dashboard/shared/DashboardSearchInput";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MAX_USER_TERM_LENGTH } from "@/lib/validations/user";
import { UserLevel, userLevelLabels } from "@/types/api/account";
import type { TriStateFilter } from "@/types/api/dashboard";
import {
  UserSortBy,
  userSortByLabels,
  type AdminUsersFilters,
  type UserFilter,
} from "@/types/api/user";

const SORT_OPTIONS = Object.values(UserSortBy);
const TRI_STATE_OPTIONS: TriStateFilter[] = ["All", "Yes", "No"];

const LEVEL_OPTIONS: DashboardPillOption<UserFilter>[] = [
  { value: "All", label: "All" },
  ...Object.values(UserLevel).map((level) => ({
    value: level,
    label: userLevelLabels[level],
  })),
];

type TriStateLabels = Record<TriStateFilter, string>;

const BANNED_LABELS: TriStateLabels = {
  All: "Any ban status",
  Yes: "Banned",
  No: "Not banned",
};

const DELETED_LABELS: TriStateLabels = {
  All: "All accounts",
  Yes: "Deleted only",
  No: "Hide deleted",
};

const EMAIL_LABELS: TriStateLabels = {
  All: "Any email status",
  Yes: "Email confirmed",
  No: "Email unconfirmed",
};

const TWO_FACTOR_LABELS: TriStateLabels = {
  All: "Any 2FA status",
  Yes: "2FA enabled",
  No: "2FA disabled",
};

type TriStateSelectProps = {
  value: TriStateFilter;
  labels: TriStateLabels;
  ariaLabel: string;
  onChange: (value: TriStateFilter) => void;
};

function TriStateSelect({
  value,
  labels,
  ariaLabel,
  onChange,
}: TriStateSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => onChange(next as TriStateFilter)}
    >
      <SelectTrigger className="w-full sm:w-48" aria-label={ariaLabel}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {TRI_STATE_OPTIONS.map((option) => (
          <SelectItem key={option} value={option}>
            {labels[option]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

type UsersToolbarProps = {
  filters: AdminUsersFilters;
  onChange: (changes: Partial<AdminUsersFilters>) => void;
};

export function UsersToolbar({ filters, onChange }: UsersToolbarProps) {
  const handleTermChange = useCallback(
    (term: string) => onChange({ term }),
    [onChange],
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <DashboardSearchInput
          term={filters.term}
          onTermChange={handleTermChange}
          maxLength={MAX_USER_TERM_LENGTH}
          placeholder="Search users by name or email…"
          ariaLabel="Search users"
        />

        <Select
          value={filters.sortBy}
          onValueChange={(value) => onChange({ sortBy: value as UserSortBy })}
        >
          <SelectTrigger className="w-full sm:w-44" aria-label="Sort users">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {userSortByLabels[option]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DashboardPillTabs
        options={LEVEL_OPTIONS}
        value={filters.filter}
        onChange={(filter) => onChange({ filter })}
        ariaLabel="User level"
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <TriStateSelect
          value={filters.banned}
          labels={BANNED_LABELS}
          ariaLabel="Filter by ban status"
          onChange={(banned) => onChange({ banned })}
        />
        <TriStateSelect
          value={filters.deleted}
          labels={DELETED_LABELS}
          ariaLabel="Filter by deleted status"
          onChange={(deleted) => onChange({ deleted })}
        />
        <TriStateSelect
          value={filters.emailConfirmed}
          labels={EMAIL_LABELS}
          ariaLabel="Filter by email confirmation"
          onChange={(emailConfirmed) => onChange({ emailConfirmed })}
        />
        <TriStateSelect
          value={filters.twoFactorEnabled}
          labels={TWO_FACTOR_LABELS}
          ariaLabel="Filter by two-factor status"
          onChange={(twoFactorEnabled) => onChange({ twoFactorEnabled })}
        />
      </div>
    </div>
  );
}
