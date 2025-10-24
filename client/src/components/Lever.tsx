import { Button } from "@/components/ui/button";
import { Hand } from "lucide-react";

interface LeverProps {
  onPull: () => void;
  disabled: boolean;
  isPulling: boolean;
}

export function Lever({ onPull, disabled, isPulling }: LeverProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Lever handle */}
      <div className="relative">
        {/* Lever shaft */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-4 h-32 bg-gradient-to-b from-chrome-silver via-chrome-silver/80 to-chrome-silver/60 rounded-full border-2 border-chrome-silver shadow-lg"></div>
        
        {/* Lever ball */}
        <div
          className={`relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-destructive via-destructive to-destructive/80 border-4 border-destructive-border shadow-2xl cursor-pointer transition-transform duration-300 ${
            isPulling ? 'animate-lever-pull' : ''
          } ${!disabled && !isPulling ? 'hover:scale-110 hover:shadow-destructive/50' : ''}`}
          style={{
            boxShadow: disabled || isPulling 
              ? '0 4px 20px rgba(220, 38, 38, 0.3)' 
              : '0 4px 20px rgba(220, 38, 38, 0.5), 0 0 40px rgba(220, 38, 38, 0.4)',
          }}
        >
          {/* Inner glow */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-destructive/20 to-transparent"></div>
        </div>
      </div>

      {/* Pull button */}
      <Button
        onClick={onPull}
        disabled={disabled}
        size="lg"
        variant="destructive"
        className="font-orbitron font-bold text-lg px-8 py-6 shadow-lg"
        data-testid="button-pull-lever"
      >
        <Hand className="w-6 h-6 mr-2" />
        {isPulling ? 'SPINNING...' : disabled ? 'WAIT...' : 'PULL LEVER'}
      </Button>

      {disabled && (
        <div className="text-muted-foreground text-sm font-rajdhani animate-pulse">
          Reels spinning...
        </div>
      )}
    </div>
  );
}
