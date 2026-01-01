import { useEffect, useState } from 'react';
import { Confetti } from './Confetti';

interface WinnerCelebrationProps {
  show: boolean;
}

export function WinnerCelebration({ show }: WinnerCelebrationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      // Play drum roll sound
      const drumRoll = new Audio('https://www.soundjay.com/drum/sounds/drum-roll-01.mp3');
      drumRoll.volume = 0.6;
      drumRoll.play().catch(() => {});

      setIsVisible(true);

      // Hide after 4 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 4000);

      return () => {
        clearTimeout(timer);
        drumRoll.pause();
      };
    }
  }, [show]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      <Confetti />
      {/* Fireworks effect */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-firework"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${20 + Math.random() * 40}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            <div className="firework-burst" />
          </div>
        ))}
      </div>
    </div>
  );
}
