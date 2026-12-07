"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { clearAuthCookies } from "@/lib/api/client";
import { useAppDispatch } from "@/lib/store/hooks";
import { clearUser } from "@/lib/store/userSlice";

const DEFAULT_REDIRECT = "/login";

// Ends the session on the client only. Use it when the backend has already
// revoked the refresh tokens (password change, account deletion), or when the
// outcome of the server call no longer matters (logout).
export function useEndSession() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return (redirectTo: string = DEFAULT_REDIRECT) => {
    clearAuthCookies();
    dispatch(clearUser());
    queryClient.removeQueries();
    router.replace(redirectTo);
  };
}