import { useMutation } from "@tanstack/react-query";
import { banUser } from "@/lib/api/user";

export function useBanUser() {
  return useMutation({
    mutationFn: banUser,
  });
}
