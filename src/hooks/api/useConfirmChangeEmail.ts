import { useMutation } from "@tanstack/react-query";
import { confirmChangeEmail } from "@/lib/api/account";

export function useConfirmChangeEmail() {
  return useMutation({
    mutationFn: confirmChangeEmail,
  });
}
