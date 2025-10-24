import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { SlotMachine } from "@/components/SlotMachine";
import { Lever } from "@/components/Lever";
import { RunningTotalCounter } from "@/components/RunningTotalCounter";
import { JackpotExplosion } from "@/components/JackpotExplosion";
import { ClaimBreakdownPanel } from "@/components/ClaimBreakdownPanel";
import { claimItems, BANKRUPTCY_THRESHOLD, type ClaimItem } from "@shared/schema";
import { AlertCircle, Scale } from "lucide-react";

export default function Game() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentTotal, setCurrentTotal] = useState(0);
  const [selectedItems, setSelectedItems] = useState<ClaimItem[]>([]);
  const [showJackpot, setShowJackpot] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const breakdownRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const recordSpinMutation = useMutation({
    mutationFn: async (totalAmount: number) => {
      return await apiRequest("POST", "/api/spins", { totalAmount });
    },
  });

  const handlePullLever = () => {
    if (isSpinning) return;

    setIsPulling(true);
    setTimeout(() => setIsPulling(false), 600);

    // Select 3 random items from the claim list
    const shuffled = [...claimItems].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);
    setSelectedItems(selected);
    
    setIsSpinning(true);
    setShowJackpot(false);
  };

  const handleSpinComplete = (items: ClaimItem[]) => {
    setIsSpinning(false);
    
    // Calculate the total for this spin
    const spinTotal = items.reduce((sum, item) => sum + item.amount, 0);
    
    // Capture the current total before animation starts
    setCurrentTotal(prevTotal => {
      const startingTotal = prevTotal;
      let accumulatedInSpin = 0;
      
      // Animate the total incrementally with delays for dramatic effect
      items.forEach((item, index) => {
        const timer = setTimeout(() => {
          accumulatedInSpin += item.amount;
          const newTotal = startingTotal + accumulatedInSpin;
          setCurrentTotal(newTotal);
          
          // Show jackpot if we exceed threshold after all items
          if (index === items.length - 1) {
            // Record the spin to backend
            recordSpinMutation.mutate(spinTotal);
            
            if (newTotal >= BANKRUPTCY_THRESHOLD) {
              const jackpotTimer = setTimeout(() => {
                setShowJackpot(true);
              }, 1000);
              timersRef.current.push(jackpotTimer);
            }
          }
        }, index * 1000);
        timersRef.current.push(timer);
      });
      
      return prevTotal; // Return unchanged until setTimeout updates it
    });
  };

  const handleReset = () => {
    // Clear any pending timers
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current = [];
    
    // Reset state
    setShowJackpot(false);
    setCurrentTotal(0);
    setSelectedItems([]);
  };

  const handleViewBreakdown = () => {
    setShowJackpot(false);
    breakdownRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      {/* Header */}
      <header className="border-b-4 border-destructive bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <AlertCircle className="w-8 h-8 text-destructive animate-pulse" />
              <h1 className="font-impact text-4xl md:text-5xl text-destructive">
                BANKRUPTCY POKIES
              </h1>
              <AlertCircle className="w-8 h-8 text-destructive animate-pulse" />
            </div>
            <p className="text-muted-foreground font-rajdhani text-lg">
              SC Diesel Tuning / Kaioken Holdings PTY LTD (ACN 628 818 815)
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Benjamin John Fearnehough - Shadow Director
            </p>
          </div>
        </div>
      </header>

      {/* Main game area */}
      <main className="container mx-auto px-4 py-12">
        {/* Alert banner */}
        <div className="mb-8 bg-destructive/20 border-2 border-destructive rounded-lg p-4 text-center">
          <div className="font-rajdhani text-lg font-semibold text-foreground flex items-center justify-center gap-2">
            <Scale className="w-5 h-5" />
            ACTIVE QCAT PROCEEDINGS - FEDERAL COURT BANKRUPTCY HISTORY
          </div>
        </div>

        {/* Running total */}
        <div className="mb-8">
          <RunningTotalCounter currentTotal={currentTotal} isSpinning={isSpinning} />
        </div>

        {/* Game area */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center max-w-6xl mx-auto">
          {/* Slot machine */}
          <div className="order-2 lg:order-1">
            <SlotMachine
              isSpinning={isSpinning}
              onSpinComplete={handleSpinComplete}
              selectedItems={selectedItems}
            />
          </div>

          {/* Lever */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-start">
            <Lever
              onPull={handlePullLever}
              disabled={isSpinning}
              isPulling={isPulling}
            />
          </div>
        </div>

        {/* How to play */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="bg-card border-2 border-card-border rounded-lg p-6">
            <h2 className="font-orbitron text-xl font-bold text-casino-gold mb-4">
              How to Play
            </h2>
            <div className="space-y-3 text-muted-foreground font-rajdhani leading-relaxed">
              <p>
                <strong className="text-foreground">1.</strong> Pull the lever to spin the reels
              </p>
              <p>
                <strong className="text-foreground">2.</strong> Watch as real QCAT claim items land on the reels
              </p>
              <p>
                <strong className="text-foreground">3.</strong> The running total accumulates with each reel
              </p>
              <p>
                <strong className="text-foreground">4.</strong> When the total exceeds <span className="text-destructive font-bold">$10,000</span>, you hit the BANKRUPT jackpot!
              </p>
              <p className="text-sm pt-3 border-t border-border">
                The $10,000 threshold is the statutory minimum for creditor bankruptcy proceedings in Australia. This QCAT claim totals <span className="text-casino-gold font-bold">${(11359.50).toLocaleString()}</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Claim breakdown */}
        <div ref={breakdownRef}>
          <ClaimBreakdownPanel />
        </div>

        {/* Legal footer */}
        <footer className="mt-16 text-center text-xs text-muted-foreground">
          <p className="mb-2">
            This is an educational demonstration showing the QCAT claim total of ${(11359.50).toLocaleString()} against SC Diesel Tuning / Kaioken Holdings PTY LTD.
          </p>
          <p>
            All amounts and claim items are based on actual court filings and documentation.
          </p>
        </footer>
      </main>

      {/* Jackpot overlay */}
      <JackpotExplosion
        isVisible={showJackpot}
        onReset={handleReset}
        onViewBreakdown={handleViewBreakdown}
      />
    </div>
  );
}
