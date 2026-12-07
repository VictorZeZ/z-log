"use client";

import { useState } from "react";
import Link from "next/link";
import { User } from "lucide-react";
import { Shimmer } from "@shimmer-from-structure/react";
import { TbChevronDown, TbLogout, TbSettings, TbUser } from "react-icons/tb";
import { ProfileDialog } from "@/components/shared/ProfileDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogoutSession } from "@/hooks/useLogoutSession";
import { useAppSelector } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";

export function UserMenu() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const user = useAppSelector((state) => state.user.data);
  const isLoading = useAppSelector((state) => state.user.isLoading);

  const { logout, isLoggingOut } = useLogoutSession();

  const buttonClass =
    "flex cursor-pointer items-center justify-between my-1 gap-2 text-indigo-950 dark:text-indigo-50 hover:bg-black/20 dark:hover:bg-white/20 duration-100";

  if (!user) {
    return (
      <Shimmer loading={isLoading}>
        <Link
          href="/login"
          className="bg-slate-one flex h-8 w-24 items-center justify-center gap-1.5 rounded-md border text-sm outline-none"
        >
          <p>Login</p>
          <User size={17} className="text-indigo-zero" />
        </Link>
      </Shimmer>
    );
  }

  return (
    <>
      <DropdownMenu>
        <Shimmer loading={isLoading}>
          <DropdownMenuTrigger asChild>
            <button className="group flex items-center gap-2 rounded-md border px-3 py-1 text-sm outline-none">
              <TbUser className="text-indigo-500" />
              {user.fullName}
              <TbChevronDown className="text-indigo-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </button>
          </DropdownMenuTrigger>
        </Shimmer>

        <DropdownMenuContent className="w-44" align="end">
          <DropdownMenuGroup>
            <DropdownMenuItem
              className={buttonClass}
              onSelect={() => setIsProfileOpen(true)}
            >
              Profile
              <TbUser className="text-indigo-500" />
            </DropdownMenuItem>

            <DropdownMenuItem asChild className={buttonClass}>
              <Link href="/dashboard/settings">
                Settings
                <TbSettings className="text-indigo-500" />
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            className={cn(
              buttonClass,
              "hover:bg-red-500/20! dark:hover:bg-red-500/20!",
            )}
            disabled={isLoggingOut}
            onClick={logout}
          >
            <p className="text-red-500">Logout</p>
            <TbLogout className="text-red-500" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ProfileDialog open={isProfileOpen} onOpenChange={setIsProfileOpen} />
    </>
  );
}
