import { useQuery } from "@tanstack/react-query";
import { usersQueryKey } from "@/hooks/api/useSearchUsers";
import { getAdminUsers } from "@/lib/api/user";
import type { AdminUsersParams } from "@/types/api/user";

export function useAdminUsers(params: AdminUsersParams) {
  return useQuery({
    queryKey: [...usersQueryKey, "admin", params],
    queryFn: () => getAdminUsers(params),
    retry: false,
    placeholderData: (previousData) => previousData,
  });
}
