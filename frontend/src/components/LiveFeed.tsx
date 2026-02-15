import { useEffect, useState, useRef } from "react";
import { Zap, Flame, Leaf, ArrowRightLeft, Droplets, Award } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

interface Transaction {
  id: number;
  message: string;
  time: string;
  type: "burn" | "retire" | "mint" | "swap" | "liquidity" | "stream";
}

const iconMap = {
  burn: <Flame className="h-3 w-3 text-orange-400 shrink-0" />,
  retire: <Leaf className="h-3 w-3 text-accent shrink-0" />,
  mint: <Award className="h-3 w-3 text-primary shrink-0" />,
  swap: <ArrowRightLeft className="h-3 w-3 text-blue-400 shrink-0" />,
  liquidity: <Droplets className="h-3 w-3 text-cyan-400 shrink-0" />,
  stream: <Zap className="h-3 w-3 text-primary shrink-0" />,
};

export function LiveFeed() {
  const [txs, setTxs] = useState<Transaction[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    // Fetch real feed data from API
    const fetchFeed = async () => {
      try {
        console.log(`[LiveFeed] Fetching from: ${API_URL}/api/feed`);
        const response = await fetch(`${API_URL}/api/feed`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("[LiveFeed] Received data:", data);
        
        // Convert API data to Transaction format
        const transactions: Transaction[] = data.map((item: any, index: number) => ({
          id: idRef.current++,
          message: item.message || `Burned ${item.total || 0} tonnes CO₂`,
          time: "just now",
          type: item.type || "burn",
        }));
        
        setTxs(transactions.slice(0, 12));
      } catch (error) {
        console.error("Failed to fetch feed:", error);
        // Fallback to empty array if API is not available
        setTxs([]);
      }
    };

    fetchFeed();
    const interval = setInterval(fetchFeed, 3000); // Update every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card h-full flex flex-col">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40">
        <Zap className="h-4 w-4 text-primary animate-pulse-glow" />
        <span className="text-sm font-medium text-foreground">Live Feed</span>
        <span className="ml-auto font-mono text-xs text-primary">● LIVE</span>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1">
        {txs.map((tx) => (
          <div
            key={tx.id}
            className="animate-slide-in px-3 py-2 rounded-md bg-secondary/40 hover:bg-secondary/70 transition-colors"
          >
            <div className="flex items-start gap-2">
              {iconMap[tx.type]}
              <div>
                <p className="text-xs font-mono text-foreground/90 leading-relaxed">
                  {tx.message}
                </p>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {tx.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
