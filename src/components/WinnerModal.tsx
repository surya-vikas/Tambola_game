import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PrizeCategory, PRIZE_LABELS } from "@/types/tambola";
import { Trophy, Search, CheckCircle, XCircle } from "lucide-react";

interface WinnerModalProps {
  isOpen: boolean;
  category: PrizeCategory | null;
  calledNumbers: number[];
  onConfirm: (name: string) => void;
  onCancel: () => void;
}

export function WinnerModal({
  isOpen,
  category,
  calledNumbers,
  onConfirm,
  onCancel,
}: WinnerModalProps) {
  const [name, setName] = useState("");
  const [verifyNumber, setVerifyNumber] = useState("");
  const [verificationResult, setVerificationResult] = useState<
    "called" | "not-called" | null
  >(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onConfirm(name.trim());
    setName("");
    setVerifyNumber("");
    setVerificationResult(null);
  };

  const handleVerify = () => {
    const num = parseInt(verifyNumber);
    if (num >= 1 && num <= 90) {
      setVerificationResult(
        calledNumbers.includes(num) ? "called" : "not-called"
      );
    }
  };

  const handleCancel = () => {
    setName("");
    setVerifyNumber("");
    setVerificationResult(null);
    onCancel();
  };

  if (!category) return null;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleCancel();
      }}
    >
      <DialogContent className="panel-glass border-primary/30 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl font-display text-primary">
            <Trophy className="w-8 h-8" />
            {PRIZE_LABELS[category]} Winner!
          </DialogTitle>
        </DialogHeader>

        {/* Ticket Verification */}
        <div className="bg-muted/30 rounded-xl p-4 border border-primary/20">
          <label className="text-sm font-semibold text-primary mb-2 block flex items-center gap-2">
            <Search className="w-4 h-4" />
            Verify Ticket Number
          </label>

          <div className="flex gap-2">
            <Input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={verifyNumber}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                setVerifyNumber(val);
                setVerificationResult(null);
              }}
              placeholder="Enter number (1–90)"
              className="bg-background/50 border-primary/30"
            />

            <Button
              type="button"
              variant="electric"
              onClick={handleVerify}
              disabled={
                !verifyNumber ||
                parseInt(verifyNumber) < 1 ||
                parseInt(verifyNumber) > 90
              }
            >
              Verify
            </Button>
          </div>

          {verificationResult && (
            <div
              className={`mt-3 flex items-center gap-2 p-2 rounded-lg ${
                verificationResult === "called"
                  ? "bg-success/20 text-success"
                  : "bg-destructive/20 text-destructive"
              }`}
            >
              {verificationResult === "called" ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    Number {verifyNumber} was called!
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    Number {verifyNumber} was NOT called!
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Winner Name */}
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">
              Enter Winner's Name
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Winner's name..."
              className="bg-muted/50 border-primary/30 text-lg h-12"
              autoFocus
            />
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gold"
              disabled={!name.trim()}
              className="flex-1"
            >
              Confirm Winner
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
