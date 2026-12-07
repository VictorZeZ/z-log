"use client";

import { TbLogout, TbSettings, TbUser } from "react-icons/tb";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SheetClose } from "@/components/ui/sheet";
import { useLogoutSession } from "@/hooks/useLogoutSession";
import { NavItem } from "./NavItem";

type AccountSectionProps = {
  onOpenProfile: () => void;
};

export function AccountSection({ onOpenProfile }: AccountSectionProps) {
  const { logout, isLoggingOut } = useLogoutSession();

  return (
    <AccordionItem value="account">
      <AccordionTrigger>Account</AccordionTrigger>
      <AccordionContent className="flex flex-col gap-1">
        <SheetClose asChild>
          <NavItem label="Profile" icon={TbUser} onClick={onOpenProfile} />
        </SheetClose>
        <SheetClose asChild>
          <NavItem
            label="Settings"
            icon={TbSettings}
            href="/dashboard/settings"
          />
        </SheetClose>
        <SheetClose asChild>
          <NavItem
            label="Logout"
            icon={TbLogout}
            variant="destructive"
            onClick={logout}
            disabled={isLoggingOut}
          />
        </SheetClose>
      </AccordionContent>
    </AccordionItem>
  );
}
