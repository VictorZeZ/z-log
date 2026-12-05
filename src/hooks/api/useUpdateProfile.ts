import { useMutation } from "@tanstack/react-query";
import { updateProfile } from "@/lib/api/account";

export function useUpdateProfile() {
  return useMutation({
    mutationFn: updateProfile,
  });
}
