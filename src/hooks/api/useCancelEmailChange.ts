import { useMutation } from "@tanstack/react-query";
import { cancelEmailChange } from "@/lib/api/account";

export function useCancelEmailChange() {
  return useMutation({
    mutationFn: cancelEmailChange,
  });
}
