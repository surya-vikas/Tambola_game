import { useState, useCallback, useEffect, useRef } from 'react';
import { GameState, PrizeCategory, Winner, PRIZE_ORDER } from '@/types/tambola';

const CALL_INTERVAL = 6 ; // seconds

const numberWords: Record<number, string> = {
  0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four',
  5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine',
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

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const announceNumber = useCallback((num: number) => {
    const digits = num.toString().split('').map(d => numberWords[parseInt(d)]).join(' ');
    const announcement = `Number ${num}. ${digits}.`;
    speak(announcement);
  }, [speak]);

  const callNextNumber = useCallback(() => {
    if (availableNumbersRef.current.length === 0) {
      setGameState(prev => ({
        ...prev,
        isRunning: false,
        isGameComplete: true,
        showFinale: true,
      }));
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableNumbersRef.current.length);
    const number = availableNumbersRef.current[randomIndex];
    availableNumbersRef.current.splice(randomIndex, 1);

    setGameState(prev => ({
      ...prev,
      currentNumber: number,
      calledNumbers: [...prev.calledNumbers, number],
      countdown: CALL_INTERVAL,
    }));

    announceNumber(number);
  }, [announceNumber]);

  const startGame = useCallback(() => {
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
    speak('Game starting! Get ready!');
    setTimeout(() => callNextNumber(), 1000);
  }, [callNextNumber, speak]);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: true }));
  }, []);

  const resumeGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: false, pendingWinnerCategory: null }));
  }, []);

  const claimPrize = useCallback((category: PrizeCategory) => {
    setGameState(prev => ({
      ...prev,
      isPaused: true,
      pendingWinnerCategory: category,
    }));
    speak(`${category === 'jaldi5' ? 'Jaldi 5' : category === 'housie' ? 'Full House' : category.replace(/([A-Z])/g, ' $1')} claimed! Please verify.`);
  }, [speak]);

  const confirmWinner = useCallback((name: string) => {
    setGameState(prev => {
      const newWinner: Winner = {
        category: prev.pendingWinnerCategory!,
        name,
        timestamp: new Date(),
      };
      const newWinners = [...prev.winners, newWinner];
      const allPrizesWon = PRIZE_ORDER.every(p => 
        newWinners.some(w => w.category === p)
      );

      if (allPrizesWon) {
        speak(`Congratulations ${name}! All prizes have been won. Game complete!`);
        return {
          ...prev,
          winners: newWinners,
          pendingWinnerCategory: null,
          isGameComplete: true,
          showFinale: true,
          isRunning: false,
          isPaused: false,
        };
      }

      speak(`Congratulations ${name}!`);
      return {
        ...prev,
        winners: newWinners,
        pendingWinnerCategory: null,
        isPaused: false,
      };
    });
  }, [speak]);

  const cancelClaim = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      pendingWinnerCategory: null,
      isPaused: false,
    }));
  }, []);

  const resetGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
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

  const closeFinale = useCallback(() => {
    setGameState(prev => ({ ...prev, showFinale: false }));
  }, []);

  // Timer logic
  useEffect(() => {
    if (gameState.isRunning && !gameState.isPaused && !gameState.isGameComplete) {
      timerRef.current = setInterval(() => {
        setGameState(prev => {
          if (prev.countdown <= 1) {
            return prev;
          }
          return { ...prev, countdown: prev.countdown - 1 };
        });
      }, 1000);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [gameState.isRunning, gameState.isPaused, gameState.isGameComplete]);

  // Call next number when countdown reaches 0
  useEffect(() => {
    if (gameState.countdown === 1 && gameState.isRunning && !gameState.isPaused) {
      const timeout = setTimeout(() => {
        callNextNumber();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [gameState.countdown, gameState.isRunning, gameState.isPaused, callNextNumber]);

  return {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    claimPrize,
    confirmWinner,
    cancelClaim,
    resetGame,
    closeFinale,
  };
}
