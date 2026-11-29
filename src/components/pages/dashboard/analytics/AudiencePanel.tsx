import { DashboardPanel } from "@/components/pages/dashboard/shared/DashboardPanel";
import { cn } from "@/lib/utils";
import type { UserOverviewResponse } from "@/types/api/dashboard";

type AudienceRow = {
  label: string;
  value: number;
  barClassName: string;
};

type AudiencePanelProps = {
  users: UserOverviewResponse;
};

export function AudiencePanel({ users }: AudiencePanelProps) {
  const total = users.totalCount;

  const rows: AudienceRow[] = [
    {
      label: "Email confirmed",
      value: users.emailConfirmedCount,
      barClassName: "bg-emerald-zero",
    },
    {
      label: "Two-factor enabled",
      value: users.twoFactorEnabledCount,
      barClassName: "bg-indigo-zero",
    },
    {
      label: "Banned",
      value: users.bannedCount,
      barClassName: "bg-amber-zero",
    },
    {
      label: "Deleted",
      value: users.deletedCount,
      barClassName: "bg-red-zero",
    },
  ];

  return (
    <DashboardPanel
      title="Audience"
      description="Share of all accounts by security and status."
    >
      <ul className="flex flex-col gap-5">
        {rows.map(({ label, value, barClassName }) => {
          const percent = total > 0 ? (value / total) * 100 : 0;

          return (
            <li key={label} className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-zero">{label}</span>
                <span className="font-medium">
                  {value.toLocaleString()}{" "}
                  <span className="text-slate-zero text-xs font-normal">
                    {percent.toFixed(1)}%
                  </span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(percent)}
                className="bg-slate-one h-2 w-full overflow-hidden rounded-full"
              >
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-200 motion-reduce:transition-none",
                    barClassName,
                  )}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardPanel>
  );
}
