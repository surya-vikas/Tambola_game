import { cn } from '@/lib/utils';

interface CurrentNumberProps {
  number: number | null;
}

export function CurrentNumber({ number }: CurrentNumberProps) {
  return (
    <div className="text-center">
      <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
        Current Number
      </p>
      <div className={cn(
        'w-32 h-32 mx-auto rounded-2xl flex items-center justify-center',
        'bg-gradient-to-br from-gold-light to-gold',
        'shadow-2xl glow-box',
        number && 'animate-scale-in'
      )}>
        <span className="font-display text-6xl font-black text-primary-foreground">
          {number ?? '—'}
        </span>
      </div>
    </div>
  );
}
