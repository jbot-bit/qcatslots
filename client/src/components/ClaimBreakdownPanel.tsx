import { claimItems, TOTAL_CLAIM_AMOUNT } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { DollarSign, FileText } from "lucide-react";

export function ClaimBreakdownPanel() {
  return (
    <div className="mt-16 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="font-impact text-4xl text-destructive mb-3">
          FULL CLAIM BREAKDOWN
        </h2>
        <p className="text-muted-foreground font-rajdhani text-lg">
          All 15 items totaling ${TOTAL_CLAIM_AMOUNT.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>

      <div className="grid gap-4">
        {claimItems.map((item, index) => (
          <Card
            key={item.id}
            className="p-6 hover-elevate transition-all duration-200"
            data-testid={`claim-item-${item.id}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Item number */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-destructive/20 border-2 border-destructive flex items-center justify-center">
                  <span className="font-orbitron text-destructive font-bold text-lg">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Item details */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                  <h3 className="font-rajdhani text-xl font-bold text-foreground">
                    {item.name}
                  </h3>
                  <div className="font-orbitron text-2xl font-black text-casino-gold flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    {item.amount.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
                
                <div className="flex items-start gap-2 text-muted-foreground text-sm">
                  <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-rajdhani leading-relaxed">
                    {item.note}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Total summary */}
      <Card className="mt-8 p-8 bg-gradient-to-br from-destructive/10 to-destructive/5 border-2 border-destructive">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="font-impact text-3xl text-destructive mb-2">
              TOTAL CLAIM AMOUNT
            </div>
            <div className="text-muted-foreground font-rajdhani">
              Exceeds $10,000 bankruptcy threshold by ${(TOTAL_CLAIM_AMOUNT - 10000).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
          <div className="font-orbitron text-6xl font-black text-casino-gold" data-testid="total-claim-amount">
            ${TOTAL_CLAIM_AMOUNT.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </Card>
    </div>
  );
}
