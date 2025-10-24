import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { TOTAL_CLAIM_AMOUNT } from "@shared/schema";
import { RotateCcw, ChevronDown, AlertTriangle, DollarSign } from "lucide-react";

interface JackpotExplosionProps {
  isVisible: boolean;
  onReset: () => void;
  onViewBreakdown: () => void;
}

export function JackpotExplosion({ isVisible, onReset, onViewBreakdown }: JackpotExplosionProps) {
  const [coins, setCoins] = useState<{ id: number; left: number; delay: number }[]>([]);

  useEffect(() => {
    if (isVisible) {
      // Generate random coin positions
      const newCoins = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setCoins(newCoins);
    } else {
      setCoins([]);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center overflow-hidden">
      {/* Animated background rays */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-1 h-full bg-gradient-to-b from-destructive/30 via-casino-gold/20 to-transparent origin-top"
            style={{
              transform: `rotate(${i * 30}deg) translateY(-50%)`,
              animation: 'spin 20s linear infinite',
            }}
          ></div>
        ))}
      </div>

      {/* Falling coins */}
      {coins.map((coin) => (
        <div
          key={coin.id}
          className="absolute text-casino-gold animate-coin-fall"
          style={{
            left: `${coin.left}%`,
            animationDelay: `${coin.delay}s`,
          }}
        >
          <DollarSign className="w-10 h-10" />
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl animate-jackpot-explosion">
        {/* Warning symbols */}
        <div className="flex justify-center gap-8 mb-6 animate-pulse">
          <AlertTriangle className="w-16 h-16 text-destructive" />
          <AlertTriangle className="w-16 h-16 text-destructive" />
          <AlertTriangle className="w-16 h-16 text-destructive" />
        </div>

        {/* Main jackpot text */}
        <div className="mb-8">
          <div className="font-impact text-8xl md:text-9xl text-destructive animate-pulse-glow mb-4" style={{ textShadow: '0 0 40px rgba(220, 38, 38, 0.8), 0 0 80px rgba(220, 38, 38, 0.5)' }}>
            BANKRUPT!
          </div>
          
          <div className="font-orbitron text-2xl text-muted-foreground mb-6">
            JACKPOT TOTAL
          </div>
          
          <div className="font-orbitron text-7xl font-black text-casino-gold mb-4" style={{ textShadow: '0 0 30px rgba(250, 204, 21, 0.6)' }}>
            ${TOTAL_CLAIM_AMOUNT.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        {/* Information banner */}
        <div className="bg-destructive/20 border-2 border-destructive rounded-lg p-6 mb-8 backdrop-blur-sm">
          <div className="text-foreground font-rajdhani text-xl font-semibold mb-3">
            STATUTORY BANKRUPTCY THRESHOLD EXCEEDED
          </div>
          <div className="text-foreground/90 text-base leading-relaxed">
            This QCAT claim total of <span className="font-bold text-casino-gold">${TOTAL_CLAIM_AMOUNT.toLocaleString()}</span> exceeds the <span className="font-bold text-destructive">$10,000 statutory threshold</span> required for creditor bankruptcy proceedings under Australian law.
          </div>
        </div>

        {/* Case details */}
        <div className="bg-card/80 border-2 border-card-border rounded-lg p-6 mb-8 backdrop-blur-sm">
          <div className="font-rajdhani text-lg font-semibold text-casino-gold mb-2">
            SC DIESEL TUNING / KAIOKEN HOLDINGS PTY LTD
          </div>
          <div className="text-muted-foreground text-sm">
            ACN 628 818 815 • Benjamin John Fearnehough (Shadow Director)
          </div>
          <div className="mt-3 text-destructive font-semibold text-sm">
            ACTIVE QCAT PROCEEDINGS • FEDERAL COURT BANKRUPTCY HISTORY
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onViewBreakdown}
            size="lg"
            variant="default"
            className="font-orbitron font-bold text-lg px-8 py-6"
            data-testid="button-view-breakdown"
          >
            <ChevronDown className="w-5 h-5 mr-2" />
            View Full Claim Breakdown
          </Button>
          
          <Button
            onClick={onReset}
            size="lg"
            variant="outline"
            className="font-orbitron font-bold text-lg px-8 py-6"
            data-testid="button-play-again"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
        </div>
      </div>
    </div>
  );
}
