import { useEffect, useState } from 'react';
import { Confetti } from './Confetti';

interface WinnerCelebrationProps {
  show: boolean;
  category: string | null;
  onFinish: () => void;
}

export function WinnerCelebration({
  show,
  category,
  onFinish,
}: WinnerCelebrationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!show || !category) return;

    // ⚡ JALDI 5 → only congrats sound
    if (category === 'jaldi5') {
      const congrats = new Audio(
        'https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3'
      );
      congrats.volume = 0.8;
      congrats.play().catch(() => {});

      const t = setTimeout(onFinish, 1500);
      return () => clearTimeout(t);
    }

    // 🟢 LINES → nothing at all
    if (
      category === 'line1' ||
      category === 'line2' ||
      category === 'line3'
    ) {
      const t = setTimeout(onFinish, 300);
      return () => clearTimeout(t);
    }

    // 🏆 HOUSIE → FULL CELEBRATION
    if (category === 'housie') {
      const drumRoll = new Audio(
        'https://www.soundjay.com/drum/sounds/drum-roll-01.mp3'
      );
      drumRoll.volume = 0.6;
      drumRoll.play().catch(() => {});

      setIsVisible(true);

      const timer = setTimeout(() => {
        setIsVisible(false);
        onFinish();
      }, 5000);

      return () => {
        clearTimeout(timer);
        drumRoll.pause();
      };
    }
  }, [show, category, onFinish]);

  // ❌ Only render UI for HOUSIE
  if (!isVisible || category !== 'housie') return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      <div className="absolute inset-0 pointer-events-none">
        <Confetti />

        {/* Fireworks */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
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
    </div>
  );
}
