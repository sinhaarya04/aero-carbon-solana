import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Leaf } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

export function HeroCounters() {
  const [carbonRetired, setCarbonRetired] = useState(0);
  const [burnRate, setBurnRate] = useState(0);

  useEffect(() => {
    // Fetch real stats from API
    const fetchStats = async () => {
      try {
        console.log(`[HeroCounters] Fetching from: ${API_URL}/api/stats`);
        const response = await fetch(`${API_URL}/api/stats`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("[HeroCounters] Received data:", data);
        
        setCarbonRetired(data.totalCarbonRetired || 0);
        setBurnRate(data.burnRate || 0);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        // Fallback to mock data if API is not available
        setCarbonRetired(1_247_832.47);
        setBurnRate(14.2);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <CounterCard
        icon={<Leaf className="h-5 w-5 text-accent" />}
        label="Total Carbon Retired"
        value={carbonRetired.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
        unit="tonnes CO₂e"
        glowClass="glow-accent"
      />
      <CounterCard
        icon={<Flame className="h-5 w-5 text-primary" />}
        label="Live Micro-Burns"
        value={burnRate.toFixed(1)}
        unit="tx / sec"
        glowClass="glow-primary"
      />
    </div>
  );
}

function CounterCard({
  icon,
  label,
  value,
  unit,
  glowClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  glowClass: string;
}) {
  return (
    <div className={`glass-card gradient-border p-6 ${glowClass}`}>
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <span className="text-sm text-muted-foreground font-medium">
          {label}
        </span>
      </div>
      <AnimatePresence mode="popLayout">
        <motion.div
          key={value}
          initial={{ y: 4, opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-mono text-4xl md:text-5xl font-bold text-foreground tracking-tight"
        >
          {value}
        </motion.div>
      </AnimatePresence>
      <span className="text-xs text-muted-foreground font-mono mt-1 block">
        {unit}
      </span>
    </div>
  );
}
