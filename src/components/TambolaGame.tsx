import { useState, useEffect } from 'react';
import { useTambolaGame } from '@/hooks/useTambolaGame';
import { NumberBoard } from './NumberBoard';
import { CurrentNumber } from './CurrentNumber';
import { CountdownRing } from './CountdownRing';
import { HostControls } from './HostControls';
import { PrizePanel } from './PrizePanel';
import { WinnerModal } from './WinnerModal';
import { GrandFinale } from './GrandFinale';
import { WinnerCelebration } from './WinnerCelebration';
import { Sparkles } from 'lucide-react';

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

  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);

  // Trigger celebration when a prize is claimed
  useEffect(() => {
    if (gameState.pendingWinnerCategory) {
      setCelebrationKey(prev => prev + 1);
      setShowCelebration(true);
    }
  }, [gameState.pendingWinnerCategory]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      {/* Winner Celebration */}
      <WinnerCelebration key={celebrationKey} show={showCelebration} />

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
        {/* Number Board - Left Side */}
        <div className="lg:col-span-2">
          <NumberBoard
            calledNumbers={gameState.calledNumbers}
            currentNumber={gameState.currentNumber}
          />
        </div>

        {/* Control Panel - Right Side */}
        <div className="space-y-6">
          {/* Current Number Display */}
          <div className="panel-glass rounded-2xl p-6">
            <CurrentNumber number={gameState.currentNumber} />
            
            {/* Countdown */}
            {gameState.isRunning && !gameState.isPaused && (
              <div className="mt-6">
                <p className="text-center text-sm text-muted-foreground mb-2">
                  Next number in
                </p>
                <CountdownRing countdown={gameState.countdown} total={6} />
              </div>
            )}

            {/* Paused State */}
            {gameState.isPaused && (
              <div className="mt-6 text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-electric-blue/20 text-electric-blue font-semibold">
                  ⏸ PAUSED
                </div>
              </div>
            )}
          </div>

          {/* Host Controls */}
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

          {/* Prize Panel */}
          <PrizePanel
            winners={gameState.winners}
            onClaimPrize={claimPrize}
            disabled={!gameState.isRunning || gameState.isPaused}
          />
        </div>
      </div>

      {/* Winner Modal */}
      <WinnerModal
        isOpen={!!gameState.pendingWinnerCategory}
        category={gameState.pendingWinnerCategory}
        calledNumbers={gameState.calledNumbers}
        onConfirm={confirmWinner}
        onCancel={cancelClaim}
      />

      {/* Grand Finale */}
      {gameState.showFinale && (
        <GrandFinale winners={gameState.winners} onClose={closeFinale} />
      )}
    </div>
  );
}
