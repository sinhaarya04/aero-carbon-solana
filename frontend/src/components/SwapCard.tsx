import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDownUp, ChevronDown, Zap } from "lucide-react";

interface TokenInput {
  symbol: string;
  name: string;
  balance: string;
  icon: string;
}

const USDC: TokenInput = { symbol: "USDC", name: "USD Coin", balance: "2,847.50", icon: "💲" };
const CARBON: TokenInput = { symbol: "CARBON", name: "Carbon Token", balance: "34,291.00", icon: "🌿" };

export function SwapCard() {
  const [fromAmount, setFromAmount] = useState("100");
  const [toAmount, setToAmount] = useState("1,247.83");
  const [fromToken] = useState(USDC);
  const [toToken] = useState(CARBON);

  const rate = 12.4783;
  const slippage = 0.1;
  const networkFee = 0.000005;
  const carbonImpact = 0.0125;

  return (
    <div className="glass-card gradient-border glow-primary p-6 w-full max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Swap</h2>
        <button className="text-muted-foreground hover:text-foreground text-xs font-mono">
          ⚙ Settings
        </button>
      </div>

      {/* From */}
      <TokenInputField
        label="You pay"
        token={fromToken}
        amount={fromAmount}
        onAmountChange={setFromAmount}
      />

      {/* Swap button */}
      <div className="flex justify-center -my-3 relative z-10">
        <button className="h-9 w-9 rounded-full bg-secondary border border-border flex items-center justify-center hover:border-primary/50 hover:bg-secondary/80 transition-all">
          <ArrowDownUp className="h-4 w-4 text-primary" />
        </button>
      </div>

      {/* To */}
      <TokenInputField
        label="You receive"
        token={toToken}
        amount={toAmount}
        onAmountChange={setToAmount}
        readOnly
      />

      {/* Rate info */}
      <div className="mt-4 space-y-2 text-xs font-mono">
        <div className="flex justify-between text-muted-foreground">
          <span>Rate</span>
          <span className="text-foreground">1 {fromToken.symbol} = {rate} {toToken.symbol}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Slippage tolerance</span>
          <span className="text-foreground">{slippage}%</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Network fee</span>
          <span className="text-primary">◎ {networkFee} SOL (~$0.001)</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Carbon impact</span>
          <span className="text-accent">{carbonImpact} tonnes CO₂</span>
        </div>
      </div>

      {/* Fee comparison */}
      <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/40 relative overflow-hidden glow-primary animate-pulse-glow">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 animate-[pulse_3s_ease-in-out_infinite]" />
        <div className="relative flex items-center gap-2 mb-2">
          <Zap className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">Solana Advantage</span>
        </div>
        <div className="relative grid grid-cols-2 gap-3 text-[11px] font-mono">
          <div>
            <p className="text-muted-foreground">Solana fee</p>
            <p className="text-primary font-semibold">$0.001</p>
          </div>
          <div>
            <p className="text-muted-foreground">Ethereum equiv.</p>
            <p className="text-destructive line-through">$4.20</p>
          </div>
          <div>
            <p className="text-muted-foreground">Time to finality</p>
            <p className="text-primary font-semibold">~400ms</p>
          </div>
          <div>
            <p className="text-muted-foreground">Carbon per tx</p>
            <p className="text-accent font-semibold">0.0000005 kg</p>
          </div>
        </div>
      </div>

      <Button variant="glow" className="w-full mt-6 h-12 text-base font-semibold">
        Swap & Offset
      </Button>
    </div>
  );
}

function TokenInputField({
  label,
  token,
  amount,
  onAmountChange,
  readOnly = false,
}: {
  label: string;
  token: TokenInput;
  amount: string;
  onAmountChange: (v: string) => void;
  readOnly?: boolean;
}) {
  return (
    <div className="rounded-xl bg-secondary/50 p-4 border border-border/30">
      <div className="flex justify-between text-xs text-muted-foreground mb-2">
        <span>{label}</span>
        <span>Balance: {token.balance}</span>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          readOnly={readOnly}
          className="flex-1 bg-transparent text-2xl font-mono font-bold text-foreground outline-none placeholder:text-muted-foreground"
          placeholder="0.00"
        />
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary border border-border/50 hover:border-primary/30 transition-colors">
          <span className="text-lg">{token.icon}</span>
          <span className="font-semibold text-sm text-foreground">{token.symbol}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
