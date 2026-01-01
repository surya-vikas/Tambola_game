import { useEffect, useState, useRef } from 'react';
import { Winner, PRIZE_LABELS } from '@/types/tambola';
import { Confetti } from './Confetti';
import { Button } from './ui/button';
import { Trophy, Star, Sparkles, Crown } from 'lucide-react';

interface GrandFinaleProps {
  winners: Winner[];
  onClose: () => void;
}

// Sound URLs for celebration
const SOUNDS = {
  drumRoll: 'https://www.soundjay.com/drum/sounds/drum-roll-01.mp3',
  fanfare: 'https://www.myinstants.com/media/sounds/tada-fanfare-a.mp3',
  applause: 'https://www.soundjay.com/human/applause-01.mp3',
  firework1: 'https://www.soundjay.com/misc/sounds/firework-1.mp3',
  firework2: 'https://www.soundjay.com/misc/sounds/firework-2.mp3',
};

export function GrandFinale({ winners, onClose }: GrandFinaleProps) {
  const [showContent, setShowContent] = useState(false);
  const [showWinners, setShowWinners] = useState(false);
  const [fireworkBursts, setFireworkBursts] = useState<number[]>([]);
  const audioRefs = useRef<HTMLAudioElement[]>([]);

  useEffect(() => {
    // Play drum roll
    const drumRoll = new Audio(SOUNDS.drumRoll);
    drumRoll.volume = 0.6;
    drumRoll.play().catch(() => {});
    audioRefs.current.push(drumRoll);

    // Show content after drum roll
    const timer1 = setTimeout(() => {
      setShowContent(true);
      
      // Play fanfare
      const fanfare = new Audio(SOUNDS.fanfare);
      fanfare.volume = 0.7;
      fanfare.play().catch(() => {});
      audioRefs.current.push(fanfare);
      
      // Play applause
      const applause = new Audio(SOUNDS.applause);
      applause.volume = 0.5;
      applause.play().catch(() => {});
      audioRefs.current.push(applause);
    }, 1500);

    // Show winners
    const timer2 = setTimeout(() => setShowWinners(true), 2500);

    // Firework sounds at intervals
    const fireworkIntervals: NodeJS.Timeout[] = [];
    for (let i = 0; i < 8; i++) {
      const timeout = setTimeout(() => {
        const sound = new Audio(i % 2 === 0 ? SOUNDS.firework1 : SOUNDS.firework2);
        sound.volume = 0.4;
        sound.play().catch(() => {});
        audioRefs.current.push(sound);
        setFireworkBursts(prev => [...prev, Date.now()]);
      }, 2000 + i * 600);
      fireworkIntervals.push(timeout);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      fireworkIntervals.forEach(t => clearTimeout(t));
      audioRefs.current.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
      });
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-background/98 flex items-center justify-center overflow-hidden">
      <Confetti />
      
      {/* Multiple Firework Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Continuous fireworks */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`fw-${i}`}
            className="absolute animate-firework"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${10 + Math.random() * 50}%`,
              animationDelay: `${0.5 + Math.random() * 4}s`,
              animationDuration: `${1.5 + Math.random() * 1}s`,
            }}
          >
            <div 
              className="firework-burst"
              style={{
                filter: `hue-rotate(${Math.random() * 360}deg)`,
              }}
            />
          </div>
        ))}
        
        {/* Dynamic bursts from sound triggers */}
        {fireworkBursts.map((id, i) => (
          <div
            key={id}
            className="absolute animate-firework"
            style={{
              left: `${15 + (i * 10) % 70}%`,
              top: `${20 + Math.random() * 30}%`,
            }}
          >
            <div className="firework-burst-large" />
          </div>
        ))}
      </div>

      {/* Sparkle overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute w-2 h-2 bg-primary rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.6 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>
      
      <div className="text-center px-4 max-w-5xl mx-auto relative z-10">
        {!showContent ? (
          <div className="animate-pulse">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Sparkles className="w-16 h-16 text-primary animate-float" />
              <Crown className="w-20 h-20 text-primary animate-float" style={{ animationDelay: '0.3s' }} />
              <Sparkles className="w-16 h-16 text-primary animate-float" style={{ animationDelay: '0.6s' }} />
            </div>
            <p className="font-display text-4xl md:text-5xl text-primary animate-pulse">
              🥁 Drum Roll... 🥁
            </p>
          </div>
        ) : (
          <div className="animate-scale-in">
            <div className="flex items-center justify-center gap-4 mb-8">
              <Star className="w-14 h-14 text-primary animate-float" style={{ animationDelay: '0s' }} />
              <Crown className="w-12 h-12 text-primary animate-float" style={{ animationDelay: '0.2s' }} />
              <Trophy className="w-24 h-24 text-primary drop-shadow-[0_0_30px_hsl(var(--primary))]" />
              <Crown className="w-12 h-12 text-primary animate-float" style={{ animationDelay: '0.4s' }} />
              <Star className="w-14 h-14 text-primary animate-float" style={{ animationDelay: '0.5s' }} />
            </div>
            
            <h1 className="font-display text-5xl md:text-8xl font-black text-primary glow-text mb-4 tracking-tight">
              🎉 GAME COMPLETE! 🎉
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12">
              ✨ Congratulations to all our amazing winners! ✨
            </p>

            {showWinners && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {winners.map((winner, index) => (
                  <div
                    key={winner.category}
                    className="winner-card rounded-2xl p-6 text-primary-foreground animate-slide-up relative overflow-hidden"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    
                    <div className="relative z-10">
                      <Trophy className="w-12 h-12 mx-auto mb-3 drop-shadow-lg" />
                      <p className="font-display text-lg font-bold mb-1 uppercase tracking-wide">
                        {PRIZE_LABELS[winner.category]}
                      </p>
                      <p className="text-3xl font-black">{winner.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {showWinners && (
              <Button
                onClick={onClose}
                variant="gold"
                size="xl"
                className="animate-fade-in text-xl px-12 py-6"
                style={{ animationDelay: '1.5s' }}
              >
                🎊 Close Celebration 🎊
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
