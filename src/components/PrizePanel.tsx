import { Button } from "@/components/ui/button";
import {
  PrizeCategory,
  PRIZE_LABELS,
  PRIZE_ORDER,
  Winner,
} from "@/types/tambola";
import { Trophy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrizePanelProps {
  winners: Winner[];
  onClaimPrize: (category: PrizeCategory) => void;
  onPause: () => void;            // ⏸ ADD THIS
  disabled: boolean;
}

export function PrizePanel({
  winners,
  onClaimPrize,
  onPause,
  disabled,
}: PrizePanelProps) {
  const getWinner = (category: PrizeCategory) =>
    winners.find((w) => w.category === category);

  return (
    <div className="panel-glass rounded-2xl p-4">
      <h3 className="font-display text-lg text-primary mb-4 flex items-center gap-2">
        <Trophy className="w-5 h-5" />
        Prize Categories
      </h3>

      <div className="space-y-2">
        {PRIZE_ORDER.map((category) => {
          const winner = getWinner(category);
          const isWon = !!winner;

          return (
            <div
              key={category}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg transition-all",
                isWon
                  ? "bg-success/20 border border-success/30"
                  : "bg-muted/30 border border-transparent"
              )}
            >
              <div className="flex items-center gap-3">
                {isWon ? (
                  <Check className="w-5 h-5 text-success" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                )}
                <div>
                  <p
                    className={cn(
                      "font-semibold",
                      isWon ? "text-success" : "text-foreground"
                    )}
                  >
                    {PRIZE_LABELS[category]}
                  </p>
                  {winner && (
                    <p className="text-sm text-success/80">{winner.name}</p>
                  )}
                </div>
              </div>

              {!isWon && (
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs"
                  disabled={disabled}
                  onClick={() => {
                    onPause();              // ⏸ PAUSE IMMEDIATELY
                    onClaimPrize(category); // THEN open modal
                  }}
                >
                  Claim
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
