import { z } from "zod";
import { passwordSchema } from "@/lib/validations/auth";

// Mirrors UpdateUserCommandValidator on the backend.
const MAX_NAME_LENGTH = 100;

// Mirrors ChangeEmailCommandValidator on the backend.
const MAX_EMAIL_LENGTH = 256;

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required.")
    .max(
      MAX_NAME_LENGTH,
      `First name must not exceed ${MAX_NAME_LENGTH} characters.`,
    ),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(
      MAX_NAME_LENGTH,
      `Last name must not exceed ${MAX_NAME_LENGTH} characters.`,
    ),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),
    newPassword: passwordSchema,
    confirmNewPassword: z.string().min(1, "Please confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match.",
    path: ["confirmNewPassword"],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must be different from current password.",
    path: ["newPassword"],
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export const requestEmailChangeSchema = z.object({
  newEmail: z
    .email("Please enter a valid email address.")
    .min(1, "Email is required.")
    .max(
      MAX_EMAIL_LENGTH,
      `Email must not exceed ${MAX_EMAIL_LENGTH} characters.`,
    ),
  currentPassword: z.string().min(1, "Current password is required."),
});

export type RequestEmailChangeFormValues = z.infer<
  typeof requestEmailChangeSchema
>;

export const disableTwoFactorSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
});

export type DisableTwoFactorFormValues = z.infer<typeof disableTwoFactorSchema>;
