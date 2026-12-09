import type { IconType } from "react-icons";
import {
  TbCategory,
  TbChartBar,
  TbDevices,
  TbLayoutDashboard,
  TbNotes,
  TbSettings,
  TbUsers,
} from "react-icons/tb";

export type NavLink = {
  title: string;
  href: string;
};

export type PathMatch = "exact" | "section" | "none";

// "exact" means the current page is the link target itself, "section" means
// it is a sub-route of the target. The root link only ever matches exactly,
// otherwise it would be active on every page.
export function getPathMatch(pathname: string, href: string): PathMatch {
  if (pathname === href) {
    return "exact";
  }

  if (href !== "/" && pathname.startsWith(`${href}/`)) {
    return "section";
  }

  return "none";
}

export const primaryNavLinks: NavLink[] = [
  {
    title: "Feed",
    href: "/",
  },
  {
    title: "Search",
    href: "/search",
  },
  {
    title: "Authors",
    href: "/authors",
  },
  {
    title: "Dashboard",
    href: "/dashboard",
  },
];

export type DashboardNavItem = NavLink & {
  icon: IconType;
  comingSoon?: boolean;
};

export type DashboardNavGroup = {
  label: string;
  adminOnly?: boolean;
  items: DashboardNavItem[];
};

export const dashboardNavGroups: DashboardNavGroup[] = [
  {
    label: "Workspace",
    items: [
      { title: "Overview", href: "/dashboard", icon: TbLayoutDashboard },
      { title: "Posts", href: "/dashboard/posts", icon: TbNotes },
    ],
  },
  {
    label: "Administration",
    adminOnly: true,
    items: [
      { title: "Users", href: "/dashboard/users", icon: TbUsers },
      { title: "Categories", href: "/dashboard/categories", icon: TbCategory },
      { title: "Analytics", href: "/dashboard/analytics", icon: TbChartBar },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Sessions", href: "/dashboard/sessions", icon: TbDevices },
      { title: "Settings", href: "/dashboard/settings", icon: TbSettings },
    ],
  },
];