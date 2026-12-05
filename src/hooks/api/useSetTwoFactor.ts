import { useMutation } from "@tanstack/react-query";
import { setTwoFactor } from "@/lib/api/account";

export function useSetTwoFactor() {
  return useMutation({
    mutationFn: setTwoFactor,
  });
}
