export enum UserLevel {
  Normal = "Normal",
  Author = "Author",
  Admin = "Admin",
  Owner = "Owner",
}

const USER_LEVEL_RANK: Record<UserLevel, number> = {
  [UserLevel.Normal]: 0,
  [UserLevel.Author]: 1,
  [UserLevel.Admin]: 2,
  [UserLevel.Owner]: 3,
};

// UserLevel is no longer numeric (the backend now serializes enums by name),
// so ordinal comparisons must go through this rank map instead of `>=`.
export function isUserLevelAtLeast(
  level: UserLevel,
  minimum: UserLevel,
): boolean {
  return USER_LEVEL_RANK[level] >= USER_LEVEL_RANK[minimum];
}

export const userLevelLabels: Record<UserLevel, string> = {
  [UserLevel.Normal]: "Normal",
  [UserLevel.Author]: "Author",
  [UserLevel.Admin]: "Admin",
  [UserLevel.Owner]: "Owner",
};

export type GetUserByIdResponse = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  level: UserLevel;
  isBanned: boolean;
  isDeleted: boolean;
  isEmailConfirmed: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type UpdateProfileRequest = {
  firstName: string;
  lastName: string;
};

export type UpdateProfileResponse = {
  id: string;
  fullName: string;
};

export type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
};

export type ChangePasswordResponse = {
  success: boolean;
};

export type SetTwoFactorRequest = {
  twoFactor: boolean;
  // Only required by the backend when disabling.
  currentPassword: string;
};

export type SetTwoFactorResponse = {
  id: string;
  twoFactorEnabled: boolean;
};

export type DeleteAccountRequest = {
  currentPassword: string;
};

export type DeleteAccountResponse = {
  success: boolean;
};

export type RequestEmailChangeRequest = {
  newEmail: string;
  currentPassword: string;
};

export type RequestEmailChangeResponse = {
  success: boolean;
  expiryMinutes: number;
};

// ChangeEmail: the code went to the current email.
// ConfirmNewEmail: the code went to the new email.
export type EmailChangePurpose = "ChangeEmail" | "ConfirmNewEmail";

export type PendingEmailChange = {
  purpose: EmailChangePurpose;
  newEmail: string;
  expiresAt: string;
};

export type ConfirmEmailChangeRequest = {
  code: string;
};

export type ConfirmChangeEmailResponse = {
  success: boolean;
  expiryMinutes: number;
};

export type ConfirmNewEmailResponse = {
  id: string;
  email: string;
};

export type ResendEmailChangeCodeResponse = {
  success: boolean;
  expiresAt: string;
};

export type CancelEmailChangeResponse = {
  success: boolean;
};
