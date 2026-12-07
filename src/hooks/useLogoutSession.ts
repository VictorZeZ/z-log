"use client";

import Cookies from "js-cookie";
import { useLogout } from "@/hooks/api/useLogout";
import { useEndSession } from "@/hooks/useEndSession";
import { handleApiError } from "@/lib/api/errorHandler";
import { ApiError } from "@/types/api/common";

const HOME_PATH = "/";

// The refresh token is already unusable server-side for these codes, so there
// is nothing to report to the user.
const SILENT_ERROR_CODES = ["NOT_FOUND", "EXPIRED", "SESSION_EXPIRED"];

export function useLogoutSession() {
  const endSession = useEndSession();
  const { mutate: logoutUser, isPending } = useLogout();

  const logout = () => {
    const refreshToken = Cookies.get("refreshToken");

    if (!refreshToken) {
      endSession(HOME_PATH);
      return;
    }

    logoutUser(
      { refreshToken },
      {
        onError: (error) => {
          const isSilent =
            error instanceof ApiError &&
            SILENT_ERROR_CODES.includes(error.errorCode);

          if (!isSilent) {
            handleApiError(error);
          }
        },
        onSettled: () => endSession(HOME_PATH),
      },
    );
  };

  return { logout, isLoggingOut: isPending };
}
