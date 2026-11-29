import { useMutation } from "@tanstack/react-query";
import { changeUserLevel } from "@/lib/api/user";

export function useChangeUserLevel() {
  return useMutation({
    mutationFn: changeUserLevel,
  });
}
