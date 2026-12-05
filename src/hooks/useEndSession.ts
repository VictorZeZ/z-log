"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { clearAuthCookies } from "@/lib/api/client";
import { useAppDispatch } from "@/lib/store/hooks";
import { clearUser } from "@/lib/store/userSlice";

// Ends the session on the client only. Use it when the backend has already
// revoked the refresh tokens (password change, account deletion).
export function useEndSession() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return () => {
    clearAuthCookies();
    dispatch(clearUser());
    queryClient.removeQueries();
    router.replace("/login");
  };
}
