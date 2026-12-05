"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { OtpCodeInput } from "@/components/shared/OtpCodeInput";
import { Button } from "@/components/ui/button";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCancelEmailChange } from "@/hooks/api/useCancelEmailChange";
import { useConfirmChangeEmail } from "@/hooks/api/useConfirmChangeEmail";
import { useConfirmNewEmail } from "@/hooks/api/useConfirmNewEmail";
import { pendingEmailChangeQueryKey } from "@/hooks/api/usePendingEmailChange";
import { useRefreshAccount } from "@/hooks/api/useRefreshAccount";
import { useResendEmailChangeCode } from "@/hooks/api/useResendEmailChangeCode";
import { handleApiError } from "@/lib/api/errorHandler";
import { secondsUntil } from "@/lib/utils";
import type { PendingEmailChange } from "@/types/api/account";
import { ApiError } from "@/types/api/common";

const CODE_LENGTH = 6;

type EmailChangeCodeStepProps = {
  pending: PendingEmailChange;
  onClose: () => void;
};

export function EmailChangeCodeStep({
  pending,
  onClose,
}: EmailChangeCodeStepProps) {
  const queryClient = useQueryClient();
  const refreshAccount = useRefreshAccount();
  const isNewEmailStage = pending.purpose === "ConfirmNewEmail";

  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(() => secondsUntil(pending.expiresAt));

  const { mutate: confirmCurrent, isPending: isConfirmingCurrent } =
    useConfirmChangeEmail();
  const { mutate: confirmNew, isPending: isConfirmingNew } =
    useConfirmNewEmail();
  const { mutate: resendCode, isPending: isResending } =
    useResendEmailChangeCode();
  const { mutate: cancelRequest, isPending: isCancelling } =
    useCancelEmailChange();

  const isBusy = isConfirmingCurrent || isConfirmingNew || isCancelling;

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setInterval(() => {
      setSeconds((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const clearPending = () =>
    queryClient.setQueryData(pendingEmailChangeQueryKey, null);

  const handleConfirm = () => {
    if (code.length !== CODE_LENGTH) return;

    if (isNewEmailStage) {
      confirmNew(
        { code },
        {
          onSuccess: () => {
            toast.success("Email address updated.");
            clearPending();
            refreshAccount();
            onClose();
          },
          onError: handleApiError,
        },
      );
      return;
    }

    confirmCurrent(
      { code },
      {
        onSuccess: () => {
          toast.info("Code confirmed. We sent a new code to your new email.");
          queryClient.invalidateQueries({
            queryKey: pendingEmailChangeQueryKey,
          });
        },
        onError: handleApiError,
      },
    );
  };

  const handleResend = () => {
    resendCode(undefined, {
      onSuccess: (data) => {
        setCode("");
        setSeconds(secondsUntil(data.expiresAt));
        toast.success("Verification code resent.");
      },
      onError: handleApiError,
    });
  };

  const handleCancelRequest = () => {
    cancelRequest(undefined, {
      onSuccess: () => {
        toast.success("Email change cancelled.");
        clearPending();
      },
      onError: (error) => {
        if (error instanceof ApiError && error.errorCode === "NOT_FOUND") {
          clearPending();
          return;
        }

        handleApiError(error);
      },
    });
  };

  const minutes = Math.floor(seconds / 60);
  const remain = seconds % 60;

  return (
    <div className="flex flex-col gap-6">
      <DialogHeader>
        <DialogTitle>
          {isNewEmailStage
            ? "Confirm your new email"
            : "Confirm your current email"}
        </DialogTitle>
        <DialogDescription className="wrap-break-word">
          {isNewEmailStage
            ? `We've sent a 6-character code to ${pending.newEmail}. Enter it to finish changing your email.`
            : "We've sent a 6-character code to your current email address. Enter it to continue."}
        </DialogDescription>
      </DialogHeader>

      <div className="flex justify-center">
        <OtpCodeInput value={code} onChange={setCode} />
      </div>

      <div className="text-center text-sm">
        {seconds > 0 ? (
          <p className="text-muted-foreground select-none">
            Resend code in{" "}
            <span className="font-medium text-slate-500">
              {String(minutes).padStart(2, "0")}:
              {String(remain).padStart(2, "0")}
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
            className="text-primary font-medium hover:underline disabled:pointer-events-none disabled:opacity-50"
          >
            Resend code
          </button>
        )}
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={handleCancelRequest}
          disabled={isBusy}
        >
          Cancel request
        </Button>
        <Button
          type="button"
          onClick={handleConfirm}
          disabled={isBusy || code.length !== CODE_LENGTH}
        >
          {isNewEmailStage ? "Confirm email" : "Continue"}
        </Button>
      </DialogFooter>
    </div>
  );
}
