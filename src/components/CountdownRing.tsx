interface CountdownRingProps {
  countdown: number;
  total: number;
}

export function CountdownRing({ countdown, total }: CountdownRingProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const progress = (countdown / total) * circumference;

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
        {/* Background ring */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
        />
        {/* Progress ring */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          className="countdown-ring"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          style={{ transition: 'stroke-dashoffset 1s linear' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-6xl font-bold text-primary glow-text">
          {countdown}
        </span>
      </div>
    </div>
  );
}
