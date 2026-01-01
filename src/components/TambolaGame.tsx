import { useState } from "react";
import { useTambolaGame } from "@/hooks/useTambolaGame";
import { NumberBoard } from "./NumberBoard";
import { CurrentNumber } from "./CurrentNumber";
import { CountdownRing } from "./CountdownRing";
import { HostControls } from "./HostControls";
import { PrizePanel } from "./PrizePanel";
import { WinnerModal } from "./WinnerModal";
import { GrandFinale } from "./GrandFinale";
import { WinnerCelebration } from "./WinnerCelebration";
import { Sparkles } from "lucide-react";

export function TambolaGame() {
  const {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    claimPrize,
    confirmWinner,
    cancelClaim,
    resetGame,
    closeFinale,
  } = useTambolaGame();

  // 🎉 Celebration state
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationCategory, setCelebrationCategory] = useState<string | null>(
    null
  );

  // ✅ CONFIRM HANDLER (THIS IS THE KEY FIX)
  const handleConfirmWinner = (name: string) => {
    // 🔒 Capture category BEFORE state changes
    const category = gameState.pendingWinnerCategory;

    // Close modal & save winner
    confirmWinner(name);

    // ⏸ Freeze game immediately
    pauseGame();

    // 🎉 Celebrate using captured category
    setCelebrationCategory(category);
    setShowCelebration(true);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      {/* 🎉 Celebration Overlay */}
      <WinnerCelebration
        show={showCelebration}
        category={celebrationCategory}
        onFinish={() => {
          setShowCelebration(false);
          setCelebrationCategory(null);
          resumeGame(); // ▶ resume AFTER celebration
        }}
      />

      {/* Header */}
      <header className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <h1 className="font-display text-3xl md:text-5xl font-black text-primary glow-text">
            TAMBOLA
          </h1>
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <p className="text-muted-foreground">Housie Game Experience</p>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Board */}
        <div className="lg:col-span-2">
          <NumberBoard
            calledNumbers={gameState.calledNumbers}
            currentNumber={gameState.currentNumber}
          />
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          <div className="panel-glass rounded-2xl p-6">
            <CurrentNumber number={gameState.currentNumber} />

            {gameState.isRunning && !gameState.isPaused && (
              <div className="mt-6">
                <p className="text-center text-sm text-muted-foreground mb-2">
                  Next number in
                </p>
                <CountdownRing countdown={gameState.countdown} total={6} />
              </div>
            )}

            {gameState.isPaused && (
              <div className="mt-6 text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-electric-blue/20 text-electric-blue font-semibold">
                  ⏸ PAUSED
                </div>
              </div>
            )}
          </div>

          <div className="panel-glass rounded-2xl p-4">
            <HostControls
              isRunning={gameState.isRunning}
              isPaused={gameState.isPaused}
              onStart={startGame}
              onPause={pauseGame}
              onResume={resumeGame}
              onReset={resetGame}
            />
          </div>

          <PrizePanel
            winners={gameState.winners}
            onClaimPrize={claimPrize}
            onPause={pauseGame} // ✅ REQUIRED
            disabled={!gameState.isRunning}
          />
        </div>
      </div>

      {/* Winner Modal */}
      <WinnerModal
        isOpen={!!gameState.pendingWinnerCategory}
        category={gameState.pendingWinnerCategory}
        calledNumbers={gameState.calledNumbers}
        onConfirm={handleConfirmWinner} // 🔥 FIX
        onCancel={cancelClaim}
      />

      {gameState.showFinale && (
        <GrandFinale winners={gameState.winners} onClose={closeFinale} />
      )}
    </div>
  );
}
