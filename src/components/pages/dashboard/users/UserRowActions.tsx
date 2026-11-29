import { Ban, Check, Ellipsis, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { AdminUserResponse } from "@/types/api/user";
import type { UserPermissions } from "./userPermissions";

type UserRowActionsProps = {
  user: AdminUserResponse;
  permissions: UserPermissions;
  isBusy: boolean;
  onToggleBan: (user: AdminUserResponse) => void;
  onChangeLevel: (user: AdminUserResponse) => void;
};

export function UserRowActions({
  user,
  permissions,
  isBusy,
  onToggleBan,
  onChangeLevel,
}: UserRowActionsProps) {
  const { canToggleBan, canChangeLevel } = permissions;
  const hasActions = canToggleBan || canChangeLevel;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={isBusy || !hasActions}
          aria-label={`Actions for ${user.fullName}`}
        >
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          disabled={!canChangeLevel}
          onClick={() => onChangeLevel(user)}
        >
          <Shield />
          Change level
        </DropdownMenuItem>
        <DropdownMenuItem
          variant={user.isBanned ? "default" : "destructive"}
          disabled={!canToggleBan}
          onClick={() => onToggleBan(user)}
        >
          {user.isBanned ? <Check /> : <Ban />}
          {user.isBanned ? "Unban" : "Ban"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
