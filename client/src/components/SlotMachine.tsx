import { useState, useEffect } from "react";
import { claimItems, type ClaimItem } from "@shared/schema";

interface SlotMachineProps {
  isSpinning: boolean;
  onSpinComplete: (items: ClaimItem[]) => void;
  selectedItems: ClaimItem[];
}

export function SlotMachine({ isSpinning, onSpinComplete, selectedItems }: SlotMachineProps) {
  const [reelPositions, setReelPositions] = useState([0, 0, 0]);
  const [displayItems, setDisplayItems] = useState<ClaimItem[][]>([[], [], []]);

  useEffect(() => {
    if (isSpinning) {
      // Create cycling arrays for each reel with random items during spin
      const cycleLists = [0, 1, 2].map(() => {
        const list: ClaimItem[] = [];
        for (let i = 0; i < 30; i++) {
          list.push(claimItems[Math.floor(Math.random() * claimItems.length)]);
        }
        return list;
      });
      setDisplayItems(cycleLists);

      // Animate each reel stopping at different times
      const staggerDelay = 800;
      [0, 1, 2].forEach((reelIndex) => {
        setTimeout(() => {
          setReelPositions(prev => {
            const newPositions = [...prev];
            newPositions[reelIndex] = 1; // Mark as stopped
            return newPositions;
          });
        }, 1500 + reelIndex * staggerDelay);
      });

      // Final completion after all reels stop
      setTimeout(() => {
        onSpinComplete(selectedItems);
      }, 1500 + 2 * staggerDelay + 500);
    } else {
      setReelPositions([0, 0, 0]);
    }
  }, [isSpinning, selectedItems, onSpinComplete]);

  return (
    <div className="relative">
      {/* Machine housing */}
      <div className="bg-gradient-to-b from-card via-card to-card/80 rounded-lg border-4 border-destructive shadow-2xl p-8 animate-flash-border">
        {/* Top chrome trim */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-chrome-silver/20 via-chrome-silver to-chrome-silver/20 h-6 w-3/4 rounded-full border-2 border-chrome-silver/40"></div>
        
        {/* Flashing lights */}
        <div className="absolute -top-2 left-4 w-3 h-3 bg-destructive rounded-full animate-pulse-glow"></div>
        <div className="absolute -top-2 right-4 w-3 h-3 bg-casino-gold rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Reel window */}
        <div className="bg-background/60 border-4 border-muted rounded-md p-6 shadow-inner backdrop-blur-sm">
          <div className="grid grid-cols-3 gap-6">
            {[0, 1, 2].map((reelIndex) => (
              <div key={reelIndex} className="relative h-48 overflow-hidden bg-background/80 rounded-md border-2 border-border shadow-lg">
                <div
                  className={`transition-transform duration-500 ${
                    isSpinning && reelPositions[reelIndex] === 0 
                      ? 'animate-spin-slot' 
                      : ''
                  }`}
                  style={{
                    transform: isSpinning && reelPositions[reelIndex] === 0 
                      ? `translateY(${-100}%)` 
                      : 'translateY(0)',
                  }}
                >
                  {/* Display cycling items or final items */}
                  {(isSpinning && reelPositions[reelIndex] === 0 
                    ? displayItems[reelIndex] 
                    : selectedItems[reelIndex] ? [selectedItems[reelIndex]] : []
                  ).map((item, idx) => (
                    item ? (
                      <div
                        key={`${item.id}-${idx}`}
                        className="h-48 flex flex-col items-center justify-center p-4 border-b-2 border-muted"
                      >
                        <div className="text-casino-gold font-orbitron text-3xl font-bold mb-2">
                          ${item.amount.toLocaleString()}
                        </div>
                        <div className="text-foreground/90 font-rajdhani text-sm font-semibold text-center leading-tight">
                          {item.name}
                        </div>
                      </div>
                    ) : null
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom chrome trim */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-chrome-silver/20 via-chrome-silver to-chrome-silver/20 h-6 w-3/4 rounded-full border-2 border-chrome-silver/40"></div>
      </div>

      {/* Corner decorations */}
      <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-br from-destructive to-destructive/50 rounded-full border-2 border-destructive-border"></div>
      <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-bl from-casino-gold to-casino-gold/50 rounded-full border-2 border-accent-border"></div>
      <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-tr from-casino-gold to-casino-gold/50 rounded-full border-2 border-accent-border"></div>
      <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-gradient-to-tl from-destructive to-destructive/50 rounded-full border-2 border-destructive-border"></div>
    </div>
  );
}
