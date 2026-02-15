import { HeroCounters } from "@/components/HeroCounters";
import { LiveFeed } from "@/components/LiveFeed";
import { BurnVelocityChart } from "@/components/BurnVelocityChart";
import { TrendingUp, Globe, Users } from "lucide-react";

const stats = [
  { label: "Protocol TVL", value: "$4.2M", icon: TrendingUp },
  { label: "Unique Wallets", value: "12,847", icon: Users },
  { label: "Carbon Credits Bridged", value: "847 Vintages", icon: Globe },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="container pt-8 pb-6">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Protocol Overview
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time carbon retirement metrics across Solana
          </p>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="glass-card p-4 flex items-center gap-3">
              <s.icon className="h-4 w-4 text-primary" />
              <div>
                <p className="font-mono text-lg font-bold text-foreground">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <HeroCounters />
      </section>

      {/* Chart + Feed */}
      <section className="container pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <BurnVelocityChart />
          </div>
          <div className="h-[420px]">
            <LiveFeed />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
