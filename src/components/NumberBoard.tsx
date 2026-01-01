import { cn } from '@/lib/utils';

interface NumberBoardProps {
  calledNumbers: number[];
  currentNumber: number | null;
}

export function NumberBoard({ calledNumbers, currentNumber }: NumberBoardProps) {
  const numbers = Array.from({ length: 90 }, (_, i) => i + 1);

  return (
    <div className="panel-glass rounded-2xl p-4 md:p-6">
      <h2 className="font-display text-xl md:text-2xl text-primary mb-4 glow-text text-center">
        TAMBOLA BOARD
      </h2>
      <div className="grid grid-cols-10 gap-1.5 md:gap-2">
        {numbers.map(num => {
          const isCalled = calledNumbers.includes(num);
          const isCurrent = num === currentNumber;
          
          return (
            <div
              key={num}
              className={cn(
                'number-cell aspect-square',
                isCalled && 'called',
                isCurrent && 'current'
              )}
            >
              <span className={cn(
                'relative z-10',
                isCalled ? 'text-primary-foreground' : 'text-muted-foreground'
              )}>
                {num}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-between text-sm text-muted-foreground">
        <span>Numbers Called: <span className="text-primary font-bold">{calledNumbers.length}</span></span>
        <span>Remaining: <span className="text-secondary font-bold">{90 - calledNumbers.length}</span></span>
      </div>
    </div>
  );
}
