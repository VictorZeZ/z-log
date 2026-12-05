import { apiClient } from "@/lib/api/client";
import type {
  CancelEmailChangeResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
  ConfirmChangeEmailResponse,
  ConfirmEmailChangeRequest,
  ConfirmNewEmailResponse,
  DeleteAccountRequest,
  DeleteAccountResponse,
  GetUserByIdResponse,
  PendingEmailChange,
  RequestEmailChangeRequest,
  RequestEmailChangeResponse,
  ResendEmailChangeCodeResponse,
  SetTwoFactorRequest,
  SetTwoFactorResponse,
  UpdateProfileRequest,
  UpdateProfileResponse,
} from "@/types/api/account";

export async function getCurrentUser(): Promise<GetUserByIdResponse> {
  return apiClient<GetUserByIdResponse>("/account/me", {
    method: "GET",
  });
}

export async function updateProfile(
  payload: UpdateProfileRequest,
): Promise<UpdateProfileResponse> {
  return apiClient<UpdateProfileResponse>("/account/me", {
    method: "PUT",
    body: payload,
  });
}

export async function changePassword(
  payload: ChangePasswordRequest,
): Promise<ChangePasswordResponse> {
  return apiClient<ChangePasswordResponse>("/account/me/password", {
    method: "PUT",
    body: payload,
  });
}

export async function setTwoFactor(
  payload: SetTwoFactorRequest,
): Promise<SetTwoFactorResponse> {
  return apiClient<SetTwoFactorResponse>("/account/me/two-factor", {
    method: "PUT",
    body: payload,
  });
}

export async function deleteAccount(
  payload: DeleteAccountRequest,
): Promise<DeleteAccountResponse> {
  return apiClient<DeleteAccountResponse>("/account/me", {
    method: "DELETE",
    body: payload,
  });
}

// The backend answers 204 when there is no active request.
export async function getPendingEmailChange(): Promise<PendingEmailChange | null> {
  const result = await apiClient<PendingEmailChange | undefined>(
    "/account/me/change-email",
    { method: "GET" },
  );

  return result ?? null;
}

export async function requestEmailChange(
  payload: RequestEmailChangeRequest,
): Promise<RequestEmailChangeResponse> {
  return apiClient<RequestEmailChangeResponse>("/account/me/change-email", {
    method: "POST",
    body: payload,
  });
}

export async function confirmChangeEmail(
  payload: ConfirmEmailChangeRequest,
): Promise<ConfirmChangeEmailResponse> {
  return apiClient<ConfirmChangeEmailResponse>(
    "/account/me/change-email/confirm",
    {
      method: "POST",
      body: payload,
    },
  );
}

export async function confirmNewEmail(
  payload: ConfirmEmailChangeRequest,
): Promise<ConfirmNewEmailResponse> {
  return apiClient<ConfirmNewEmailResponse>(
    "/account/me/change-email/confirm-new",
    {
      method: "POST",
      body: payload,
    },
  );
}

export async function resendEmailChangeCode(): Promise<ResendEmailChangeCodeResponse> {
  return apiClient<ResendEmailChangeCodeResponse>(
    "/account/me/change-email/resend",
    { method: "POST" },
  );
}

export async function cancelEmailChange(): Promise<CancelEmailChangeResponse> {
  return apiClient<CancelEmailChangeResponse>("/account/me/change-email", {
    method: "DELETE",
  });
}
