"use client";

import { useState } from "react";
import Link from "next/link";
import { Dot, User } from "lucide-react";
import { TbMenu2 } from "react-icons/tb";
import { Shimmer } from "@shimmer-from-structure/react";
import { ProfileDialog } from "@/components/shared/ProfileDialog";
import { Accordion } from "@/components/ui/accordion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAppSelector } from "@/lib/store/hooks";
import {
  UserLevel,
  isUserLevelAtLeast,
  userLevelLabels,
} from "@/types/api/account";
import { SheetNavLinks } from "./SheetNavLinks";
import { AccountSection } from "./AccountSection";
import { PostsSection } from "./PostsSection";
import { ThemeSection } from "./ThemeSection";

export function SiteNav() {
  const user = useAppSelector((state) => state.user.data);
  const isLoading = useAppSelector((state) => state.user.isLoading);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const canAccessPosts = Boolean(
    user && isUserLevelAtLeast(user.level, UserLevel.Author),
  );

  return (
    <div className="flex items-center gap-2">
      {!user && (
        <Shimmer loading={isLoading}>
          <Link
            href="/login"
            className="bg-slate-one flex h-8 w-24 items-center justify-center gap-1.5 rounded-md border text-sm outline-none"
          >
            <p>Login</p>
            <User size={17} className="text-indigo-zero" />
          </Link>
        </Shimmer>
      )}

      <Sheet>
        <SheetTrigger asChild>
          <button
            className="bg-slate-one flex size-9 items-center justify-center rounded-md border outline-none"
            aria-label="Open navigation menu"
          >
            <TbMenu2 size={20} />
          </button>
        </SheetTrigger>

        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Z LOG</SheetTitle>
            <SheetDescription>
              {user ? (
                <>
                  {user.fullName}
                  <Dot className="inline-block" />
                  {userLevelLabels[user.level]}
                </>
              ) : (
                <>
                  <SheetClose asChild>
                    <Link
                      href="/login"
                      className="text-primary font-medium hover:underline"
                    >
                      Login
                    </Link>
                  </SheetClose>{" "}
                  to access more features...
                </>
              )}
            </SheetDescription>
          </SheetHeader>

          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pb-6">
            <SheetNavLinks />

            <div className="bg-border/50 -mx-1 h-px" />

            <Accordion type="multiple">
              {user && (
                <AccountSection onOpenProfile={() => setIsProfileOpen(true)} />
              )}
              {canAccessPosts && <PostsSection />}
              <ThemeSection />
            </Accordion>
          </div>
        </SheetContent>
      </Sheet>

      <ProfileDialog open={isProfileOpen} onOpenChange={setIsProfileOpen} />
    </div>
  );
}
