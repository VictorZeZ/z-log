"use client";

import { useQueryClient } from "@tanstack/react-query";
import { currentUserQueryKey } from "@/hooks/api/useCurrentUser";
import { getCurrentUser } from "@/lib/api/account";
import { useAppDispatch } from "@/lib/store/hooks";
import { setUser, setUserLoading } from "@/lib/store/userSlice";

// Puts the freshly authenticated user into the store right away. LoadSession
// cannot be relied on here: it stays mounted across client navigations and its
// observer may be detached from the cache after a logout.
export function useStartSession() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return async () => {
    dispatch(setUserLoading(true));

    try {
      const user = await queryClient.fetchQuery({
        queryKey: currentUserQueryKey,
        queryFn: getCurrentUser,
      });
      dispatch(setUser(user));
    } catch {
      // The tokens are already stored; the next full load restores the session.
    } finally {
      dispatch(setUserLoading(false));
    }
  };
}
