import { useMutation } from "@tanstack/react-query";
import { changePassword } from "@/lib/api/account";

export function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
  });
}
