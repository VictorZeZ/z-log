import { useQueryClient } from "@tanstack/react-query";
import { currentUserQueryKey } from "@/hooks/api/useCurrentUser";
import { dashboardQueryKey } from "@/hooks/api/useDashboardOverview";

export function useRefreshAccount() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: currentUserQueryKey });
    queryClient.invalidateQueries({ queryKey: dashboardQueryKey });
  };
}
