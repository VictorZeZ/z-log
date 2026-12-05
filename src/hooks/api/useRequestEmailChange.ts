import { useMutation } from "@tanstack/react-query";
import { requestEmailChange } from "@/lib/api/account";

export function useRequestEmailChange() {
  return useMutation({
    mutationFn: requestEmailChange,
  });
}
