export type PrizeCategory = 
  | 'jaldi5' 
  | 'firstLine' 
  | 'secondLine' 
  | 'thirdLine' 
  | 'housie';

export interface Winner {
  category: PrizeCategory;
  name: string;
  timestamp: Date;
}

export interface GameState {
  isRunning: boolean;
  isPaused: boolean;
  calledNumbers: number[];
  currentNumber: number | null;
  countdown: number;
  winners: Winner[];
  isGameComplete: boolean;
  showFinale: boolean;
  pendingWinnerCategory: PrizeCategory | null;
}

export const PRIZE_LABELS: Record<PrizeCategory, string> = {
  jaldi5: 'Jaldi 5',
  firstLine: '1st Line',
  secondLine: '2nd Line',
  thirdLine: '3rd Line',
  housie: 'Full House',
};

export const PRIZE_ORDER: PrizeCategory[] = [
  'jaldi5',
  'firstLine',
  'secondLine',
  'thirdLine',
  'housie',
];
