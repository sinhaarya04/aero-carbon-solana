import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDownUp, ChevronDown, Zap } from "lucide-react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { useToast } from "@/hooks/use-toast";

// Dynamic import for @solana/spl-token
let TOKEN_2022_PROGRAM_ID: PublicKey;
let transferChecked: any;
let getAssociatedTokenAddress: any;
let splTokenLoaded = false;

// Try to load spl-token dynamically
(async () => {
  try {
    const splToken = await import("@solana/spl-token");
    TOKEN_2022_PROGRAM_ID = splToken.TOKEN_2022_PROGRAM_ID;
    transferChecked = splToken.transferChecked;
    getAssociatedTokenAddress = splToken.getAssociatedTokenAddress;
    splTokenLoaded = true;
    console.log("✅ @solana/spl-token loaded successfully");
  } catch (e) {
    console.error("❌ @solana/spl-token not installed. Install it with: npm install @solana/spl-token");
    // Fallback values for demo mode
    TOKEN_2022_PROGRAM_ID = new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");
    splTokenLoaded = false;
  }
})();

interface TokenInput {
  symbol: string;
  name: string;
  balance: string;
  icon: string;
}

const USDC: TokenInput = { symbol: "USDC", name: "USD Coin", balance: "2,847.50", icon: "💲" };
const CARBON: TokenInput = { symbol: "CARBON", name: "Carbon Token", balance: "34,291.00", icon: "🌿" };

// TODO: Replace with your actual Token-2022 mint address after initialization
// This should be the mint address from running initialize-token.ts
const AERO_TOKEN_MINT = new PublicKey("11111111111111111111111111111111"); // Placeholder - update this!

export function SwapCard() {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [splTokenReady, setSplTokenReady] = useState(false);
  
  const [fromAmount, setFromAmount] = useState("100");
  const [toAmount, setToAmount] = useState("1,247.83");
  const [fromToken] = useState(USDC);
  const [toToken] = useState(CARBON);

  const rate = 12.4783;
  const slippage = 0.1;
  const networkFee = 0.000005;
  const carbonImpact = 0.0125;

  // Check if spl-token is loaded
  useEffect(() => {
    const checkSplToken = async () => {
      try {
        const splToken = await import("@solana/spl-token");
        setSplTokenReady(true);
        console.log("✅ SPL Token ready");
      } catch (e) {
        console.error("❌ SPL Token not available:", e);
        setSplTokenReady(false);
      }
    };
    checkSplToken();
  }, []);

  // Demo handler: Quick fix for live demo
  const handleSwap = async () => {
    console.log("🔘 Button clicked! Initializing burn of 0.0125 tonnes...");
    
    try {
      setIsLoading(true);
      
      // Call Flask API to trigger mock burn
      const response = await fetch('http://localhost:5001/api/trigger-mock-burn', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        console.log("✅ Mock burn successful:", data);
        toast({
          title: "Carbon Offset Complete! 🌱",
          description: `Burned ${data.burnAmount} tonnes CO₂. Total: ${data.newTotal} tonnes`,
        });
        
        // Refresh the page data after a short delay
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        throw new Error(data.error || "Failed to trigger burn");
      }
    } catch (err: any) {
      console.error("❌ Mock burn failed:", err);
      toast({
        title: "Demo Error",
        description: err.message || "Failed to trigger mock burn. Is the API server running?",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Transaction handler that triggers the transfer hook (for production)
  const handleSwapAndOffset = async () => {
    console.log("🔘 Button clicked!");
    console.log("📍 Wallet connected:", !!publicKey);
    console.log("📍 Wallet address:", publicKey?.toBase58());
    console.log("📦 SPL Token ready:", splTokenReady);
    
    if (!publicKey) {
      console.log("❌ No wallet connected");
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to continue",
        variant: "destructive",
      });
      return;
    }

    // Try to load spl-token if not already loaded
    if (!splTokenReady) {
      try {
        const splToken = await import("@solana/spl-token");
        TOKEN_2022_PROGRAM_ID = splToken.TOKEN_2022_PROGRAM_ID;
        transferChecked = splToken.transferChecked;
        getAssociatedTokenAddress = splToken.getAssociatedTokenAddress;
        setSplTokenReady(true);
        console.log("✅ SPL Token loaded on demand");
      } catch (e) {
        console.error("❌ @solana/spl-token not installed");
        toast({
          title: "Package Missing",
          description: "Please install @solana/spl-token: npm install @solana/spl-token",
          variant: "destructive",
        });
        return;
      }
    }

    // Check if functions are available
    if (!transferChecked || !getAssociatedTokenAddress) {
      console.error("❌ Transfer functions not available");
      toast({
        title: "Package Error",
        description: "SPL Token functions not loaded. Check console.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsLoading(true);
      console.log("🚀 Starting Aero Swap & Offset...");
      console.log("📍 Wallet:", publicKey.toBase58());
      console.log("💰 Amount:", fromAmount);

      // Parse the amount (remove commas, convert to number)
      const amount = parseFloat(fromAmount.replace(/,/g, ""));
      if (isNaN(amount) || amount <= 0) {
        throw new Error("Invalid amount");
      }

      // Convert to token amount (6 decimals for USDC)
      const decimals = 6;
      const tokenAmount = BigInt(Math.floor(amount * Math.pow(10, decimals)));
      console.log("🔢 Token amount:", tokenAmount.toString());

      // For demo: Use a destination address (in production, this would be the swap destination)
      // You can use a burn address or another wallet for testing
      const destinationPubkey = new PublicKey("11111111111111111111111111111111"); // Placeholder - update this!
      console.log("🎯 Destination:", destinationPubkey.toBase58());

      // Get associated token accounts
      console.log("🔍 Getting token accounts...");
      const sourceTokenAccount = await getAssociatedTokenAddress(
        AERO_TOKEN_MINT,
        publicKey,
        false,
        TOKEN_2022_PROGRAM_ID
      );
      console.log("📥 Source account:", sourceTokenAccount.toBase58());

      const destinationTokenAccount = await getAssociatedTokenAddress(
        AERO_TOKEN_MINT,
        destinationPubkey,
        false,
        TOKEN_2022_PROGRAM_ID
      );
      console.log("📤 Destination account:", destinationTokenAccount.toBase58());

      // Create transfer transaction - this will trigger the transfer hook!
      // Using transferChecked with TOKEN_2022_PROGRAM_ID automatically invokes the transfer hook
      console.log("📝 Creating transfer transaction...");
      const signature = await transferChecked(
        connection,
        publicKey, // Payer/Authority
        sourceTokenAccount, // Source token account
        AERO_TOKEN_MINT, // Mint
        destinationTokenAccount, // Destination token account
        publicKey, // Authority (owner of source account)
        tokenAmount, // Amount
        decimals, // Decimals
        [], // Additional signers
        { commitment: "confirmed" }, // Confirm options
        TOKEN_2022_PROGRAM_ID // Token-2022 program ID (this triggers the hook!)
      );

      console.log("✅ Success! On-chain signature:", signature);
      
      toast({
        title: "Swap & Offset Successful! 🌱",
        description: `Transaction: ${signature.slice(0, 8)}...`,
      });

      // The transfer hook will automatically:
      // 1. Calculate 10% offset
      // 2. Log "Aero Protocol:" event
      // 3. Trigger the indexer to update the database
      
    } catch (err: any) {
      console.error("❌ Transaction failed:", err);
      console.error("Error details:", {
        message: err.message,
        stack: err.stack,
        name: err.name,
      });
      toast({
        title: "Transaction Failed",
        description: err.message || "Failed to execute swap and offset. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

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

      <Button 
        variant="glow" 
        className="w-full mt-6 h-12 text-base font-semibold"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log("🔘 Button onClick fired!");
          // Use demo handler for quick demo, or full handler for production
          handleSwap(); // Quick demo mode
          // handleSwapAndOffset(); // Full production mode (uncomment when ready)
        }}
        disabled={isLoading}
        type="button"
      >
        {isLoading ? "Processing..." : "Swap & Offset"}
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
