import { useState, useCallback, useEffect, useRef } from "react";
import { GameState, PrizeCategory, Winner, PRIZE_ORDER } from "@/types/tambola";

const CALL_INTERVAL = 6;

const numberWords: Record<number, string> = {
  0: "zero",
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
};

export function useTambolaGame() {
  const [gameState, setGameState] = useState<GameState>({
    isRunning: false,
    isPaused: false,
    calledNumbers: [],
    currentNumber: null,
    countdown: CALL_INTERVAL,
    winners: [],
    isGameComplete: false,
    showFinale: false,
    pendingWinnerCategory: null,
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const availableNumbersRef = useRef<number[]>([]);

  /* 🧊 HARD TIMER KILL */
  const clearAllTimers = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  /* 🔊 SPEECH */
  const speak = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.9;
      u.volume = 1;
      window.speechSynthesis.speak(u);
    }
  }, []);

  /* 📢 ANNOUNCE NUMBER */
  const announceNumber = useCallback(
    (num: number) => {
      const digits = num
        .toString()
        .split("")
        .map((d) => numberWords[+d])
        .join(" ");
      speak(`Number ${num}. ${digits}.`);
    },
    [speak]
  );

  /* 🎯 CALL NEXT NUMBER */
  const callNextNumber = useCallback(() => {
    if (availableNumbersRef.current.length === 0) {
      clearAllTimers();
      setGameState((prev) => ({
        ...prev,
        isRunning: false,
        isGameComplete: true,
        showFinale: true,
      }));
      return;
    }

    const index = Math.floor(
      Math.random() * availableNumbersRef.current.length
    );
    const number = availableNumbersRef.current.splice(index, 1)[0];

    setGameState((prev) => ({
      ...prev,
      currentNumber: number,
      calledNumbers: [...prev.calledNumbers, number],
      countdown: CALL_INTERVAL,
    }));

    announceNumber(number);
  }, [announceNumber]);

  /* ▶ START GAME */
  const startGame = useCallback(() => {
    clearAllTimers();

    availableNumbersRef.current = Array.from({ length: 90 }, (_, i) => i + 1);

    setGameState({
      isRunning: true,
      isPaused: false,
      calledNumbers: [],
      currentNumber: null,
      countdown: CALL_INTERVAL,
      winners: [],
      isGameComplete: false,
      showFinale: false,
      pendingWinnerCategory: null,
    });

    speak("Game starting. Get ready.");
  }, [speak]);

  /* ⏸ HARD PAUSE (FREEZE AT ANY SECOND) */
  const pauseGame = useCallback(() => {
    clearAllTimers();
    setGameState((prev) => ({ ...prev, isPaused: true }));
  }, []);

  /* ▶ RESUME */
  const resumeGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, isPaused: false }));
  }, []);

  /* 🏆 CLAIM PRIZE (FREEZE ALWAYS) */
  const claimPrize = useCallback(
    (category: PrizeCategory) => {
      clearAllTimers();

      setGameState((prev) => ({
        ...prev,
        isPaused: true,
        pendingWinnerCategory: category,
      }));

      speak("Prize claimed. Please verify.");
    },
    [speak]
  );

  /* ✅ CONFIRM WINNER */
  const confirmWinner = useCallback(
    (name: string) => {
      setGameState((prev) => {
        const winner: Winner = {
          category: prev.pendingWinnerCategory!,
          name,
          timestamp: new Date(),
        };

        const winners = [...prev.winners, winner];
        const allWon = PRIZE_ORDER.every((p) =>
          winners.some((w) => w.category === p)
        );

        if (allWon) {
          speak(`Congratulations ${name}. Game complete.`);
          clearAllTimers();
          return {
            ...prev,
            winners,
            isGameComplete: true,
            showFinale: true,
            isRunning: false,
            isPaused: false,
            pendingWinnerCategory: null,
          };
        }

        speak(`Congratulations ${name}.`);
        return {
          ...prev,
          winners,
          pendingWinnerCategory: null,
          isPaused: false,
        };
      });
    },
    [speak]
  );

  /* ❌ CANCEL CLAIM */
  const cancelClaim = useCallback(() => {
    clearAllTimers();
    setGameState((prev) => ({
      ...prev,
      pendingWinnerCategory: null,
      isPaused: false,
    }));
  }, []);

  /* 🔄 RESET */
  const resetGame = useCallback(() => {
    clearAllTimers();
    availableNumbersRef.current = [];
    setGameState({
      isRunning: false,
      isPaused: false,
      calledNumbers: [],
      currentNumber: null,
      countdown: CALL_INTERVAL,
      winners: [],
      isGameComplete: false,
      showFinale: false,
      pendingWinnerCategory: null,
    });
  }, []);

  /* ⏱️ SINGLE SOURCE TIMER */
  useEffect(() => {
    if (
      !gameState.isRunning ||
      gameState.isPaused ||
      gameState.isGameComplete ||
      gameState.pendingWinnerCategory
    ) {
      return;
    }

    timerRef.current = setInterval(() => {
      setGameState((prev) => {
        if (prev.countdown === 1) {
          callNextNumber();
          return { ...prev, countdown: CALL_INTERVAL };
        }
        return { ...prev, countdown: prev.countdown - 1 };
      });
    }, 1000);

    return clearAllTimers;
  }, [
    gameState.isRunning,
    gameState.isPaused,
    gameState.isGameComplete,
    gameState.pendingWinnerCategory,
    callNextNumber,
  ]);

  return {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    claimPrize,
    confirmWinner,
    cancelClaim,
    resetGame,
    closeFinale: () =>
      setGameState((p) => ({ ...p, showFinale: false })),
  };
}
