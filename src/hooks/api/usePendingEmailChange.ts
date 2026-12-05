import { useQuery } from "@tanstack/react-query";
import { getPendingEmailChange } from "@/lib/api/account";

export const pendingEmailChangeQueryKey = ["emailChange"] as const;

// gcTime 0: the dialog must always open on the server's current stage,
// never on a cached one.
export function usePendingEmailChange() {
  return useQuery({
    queryKey: pendingEmailChangeQueryKey,
    queryFn: getPendingEmailChange,
    retry: false,
    gcTime: 0,
  });
}
