"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import type { Pill } from "@/lib/types";

type PillTimeDialogProps = {
  isOpen: boolean;
  pill: Pill;
  userName: string;
  onAcknowledge: (pill: Pill, confirmationName: string) => boolean;
  onClose: () => void;
  onMissed: (pill: Pill) => void;
};

const ACKNOWLEDGEMENT_TIMEOUT = 120; // 2 minutes in seconds

export function PillTimeDialog({
  isOpen,
  pill,
  userName,
  onAcknowledge,
  onClose,
  onMissed,
}: PillTimeDialogProps) {
  const [confirmationName, setConfirmationName] = useState("");
  const [countdown, setCountdown] = useState(ACKNOWLEDGEMENT_TIMEOUT);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(ACKNOWLEDGEMENT_TIMEOUT);
      setConfirmationName("");
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onMissed(pill);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, onMissed, pill]);

  const handleConfirm = () => {
    if(onAcknowledge(pill, confirmationName)) {
        onClose();
    }
  };

  const progressValue = (countdown / ACKNOWLEDGEMENT_TIMEOUT) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-center">
            It's Time for Your Medication!
          </DialogTitle>
          <DialogDescription className="text-center text-lg">
            Please take your <strong>{pill.name} ({pill.dosage})</strong>.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
            <p className="text-sm text-center text-muted-foreground mb-2">A notification will be sent if not acknowledged.</p>
            <Progress value={progressValue} className="w-full" />
            <p className="text-xs text-center text-muted-foreground mt-2 font-mono">
                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')} remaining
            </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name-confirm">
            Type your name ({userName}) to confirm:
          </Label>
          <Input
            id="name-confirm"
            type="text"
            placeholder="Your name"
            value={confirmationName}
            onChange={(e) => setConfirmationName(e.target.value)}
            autoComplete="off"
          />
        </div>

        <DialogFooter className="sm:justify-center">
          <Button type="button" size="lg" onClick={handleConfirm}>
            I've Taken My Pill
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
