import { useMutation } from "@tanstack/react-query";
import { confirmNewEmail } from "@/lib/api/account";

export function useConfirmNewEmail() {
  return useMutation({
    mutationFn: confirmNewEmail,
  });
}
