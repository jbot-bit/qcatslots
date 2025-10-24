import { useEffect, useState } from "react";
import { BANKRUPTCY_THRESHOLD } from "@shared/schema";
import { AlertTriangle } from "lucide-react";

interface RunningTotalCounterProps {
  currentTotal: number;
  isSpinning: boolean;
}

export function RunningTotalCounter({ currentTotal, isSpinning }: RunningTotalCounterProps) {
  const [displayTotal, setDisplayTotal] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (currentTotal !== displayTotal) {
      // Handle reset case (currentTotal < displayTotal)
      if (currentTotal < displayTotal) {
        setDisplayTotal(currentTotal);
        setIsAnimating(false);
      } else {
        // Animate upward
        setIsAnimating(true);
        const increment = (currentTotal - displayTotal) / 30;
        const timer = setInterval(() => {
          setDisplayTotal(prev => {
            const next = prev + increment;
            if (next >= currentTotal) {
              clearInterval(timer);
              setIsAnimating(false);
              return currentTotal;
            }
            return next;
          });
        }, 30);
        return () => clearInterval(timer);
      }
    }
  }, [currentTotal, displayTotal]);

  // Calculate color based on proximity to threshold
  const getColor = () => {
    const ratio = displayTotal / BANKRUPTCY_THRESHOLD;
    if (ratio < 0.5) return 'text-neon-green';
    if (ratio < 0.8) return 'text-casino-gold';
    if (ratio < 1.0) return 'text-warning-orange';
    return 'text-destructive';
  };

  const getPulseIntensity = () => {
    const ratio = displayTotal / BANKRUPTCY_THRESHOLD;
    if (ratio < 0.5) return '';
    if (ratio < 0.8) return 'animate-pulse';
    if (ratio < 1.0) return 'animate-pulse-glow';
    return 'animate-shake';
  };

  return (
    <div className="bg-card border-4 border-card-border rounded-lg p-6 shadow-xl">
      <div className="text-center">
        <div className="text-muted-foreground font-rajdhani text-sm uppercase tracking-wider mb-2">
          QCAT Claim Total
        </div>
        
        {/* LED-style digital display */}
        <div className="bg-background/80 border-2 border-border rounded-md p-6 shadow-inner">
          <div className={`font-orbitron text-6xl font-black tracking-wider ${getColor()} ${getPulseIntensity()} transition-colors duration-300`}>
            ${displayTotal.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        {/* Threshold indicator */}
        <div className="mt-4 flex items-center justify-between px-2">
          <div className="text-muted-foreground font-rajdhani text-xs">
            $0
          </div>
          <div className="flex-1 mx-4">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  displayTotal >= BANKRUPTCY_THRESHOLD 
                    ? 'bg-gradient-to-r from-destructive to-destructive animate-pulse' 
                    : 'bg-gradient-to-r from-neon-green via-casino-gold to-warning-orange'
                }`}
                style={{ width: `${Math.min((displayTotal / BANKRUPTCY_THRESHOLD) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
          <div className="text-destructive font-orbitron text-xs font-bold">
            ${BANKRUPTCY_THRESHOLD.toLocaleString()}
            <div className="text-[10px] text-muted-foreground">BANKRUPT!</div>
          </div>
        </div>

        {displayTotal >= BANKRUPTCY_THRESHOLD && (
          <div className="mt-3 text-destructive font-impact text-2xl animate-pulse-glow flex items-center justify-center gap-2">
            <AlertTriangle className="w-6 h-6" />
            BANKRUPTCY THRESHOLD EXCEEDED
            <AlertTriangle className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
}
