import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

interface HostControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
}

export function HostControls({
  isRunning,
  isPaused,
  onStart,
  onPause,
  onResume,
  onReset,
}: HostControlsProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {!isRunning ? (
        <Button
          onClick={onStart}
          variant="gold"
          size="lg"
          className="gap-2"
        >
          <Play className="w-5 h-5" />
          Start Game
        </Button>
      ) : isPaused ? (
        <Button
          onClick={onResume}
          variant="success"
          size="lg"
          className="gap-2"
        >
          <Play className="w-5 h-5" />
          Resume
        </Button>
      ) : (
        <Button
          onClick={onPause}
          variant="electric"
          size="lg"
          className="gap-2"
        >
          <Pause className="w-5 h-5" />
          Pause
        </Button>
      )}
      {isRunning && (
        <Button
          onClick={onReset}
          variant="outline"
          size="lg"
          className="gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          Reset
        </Button>
      )}
      <div className="flex items-center gap-2 text-sm text-muted-foreground px-3">
        <Volume2 className="w-4 h-4" />
        <span>Voice On</span>
      </div>
    </div>
  );
}
