import { SwapCard } from "@/components/SwapCard";
import { DepthChart } from "@/components/DepthChart";

const Swap = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">
            DEX Terminal
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Swap tokens and retire carbon in a single transaction
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <SwapCard />
          <DepthChart />
        </div>
      </section>
    </div>
  );
};

export default Swap;
