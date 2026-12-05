import { useMutation } from "@tanstack/react-query";
import { resendEmailChangeCode } from "@/lib/api/account";

export function useResendEmailChangeCode() {
  return useMutation({
    mutationFn: resendEmailChangeCode,
  });
}
