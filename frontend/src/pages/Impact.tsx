import { CarbonSeedling } from "@/components/CarbonSeedling";
import { TierProgress } from "@/components/TierProgress";
import { Wallet, Leaf, Flame, Award } from "lucide-react";
import { useWallet } from "@solana/wallet-adapter-react";

const Impact = () => {
  const { publicKey } = useWallet();
  const burnedTonnes = 3.47;

  // Format wallet address: first 6 chars + ... + last 4 chars
  const formatWalletAddress = (address: string) => {
    if (address.length <= 10) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const walletDisplay = publicKey 
    ? formatWalletAddress(publicKey.toBase58())
    : "Not Connected";

  return (
    <div className="min-h-screen bg-background">
      <section className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">
            Impact Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your on-chain carbon retirement footprint
          </p>
        </div>

        {/* Profile */}
        <div className="glass-card p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Wallet className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-foreground">
                {walletDisplay}
              </p>
              <p className="text-xs text-muted-foreground">
                {publicKey ? "Connected since Jan 2025" : "Connect wallet to view impact"} · Sapling Tier
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <StatBlock
              icon={<Leaf className="h-4 w-4 text-accent" />}
              label="Total Retired"
              value={`${burnedTonnes} t`}
            />
            <StatBlock
              icon={<Flame className="h-4 w-4 text-primary" />}
              label="Transactions"
              value="247"
            />
            <StatBlock
              icon={<Award className="h-4 w-4 text-primary" />}
              label="cNFTs Minted"
              value="3"
            />
          </div>
        </div>

        {/* Seedling + Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="glass-card p-8 flex justify-center">
            <CarbonSeedling tier="Sapling" burnedTonnes={burnedTonnes} />
          </div>
          <div className="space-y-6">
            <TierProgress
              current={burnedTonnes}
              nextThreshold={10}
              currentTier="Sapling"
              nextTier="Oak"
            />

            <div className="glass-card p-6">
              <h3 className="text-sm font-medium text-foreground mb-5">
                Evolution Journey
              </h3>
              <div className="relative">
                {/* Connecting line */}
                <div className="absolute left-[18px] top-3 bottom-3 w-0.5 bg-border" />
                <div
                  className="absolute left-[18px] top-3 w-0.5 bg-gradient-to-b from-primary to-accent"
                  style={{ height: "calc(25% + 12px)" }}
                />

                {[
                  { tier: "Seedling", range: "0 – 1t", icon: "🌱", done: true },
                  { tier: "Sapling", range: "1 – 10t", icon: "🌿", active: true },
                  { tier: "Oak", range: "10 – 100t", icon: "🌳", done: false },
                  { tier: "Sequoia", range: "100t+", icon: "🏔️", done: false },
                ].map((t, i) => (
                  <div key={t.tier} className="relative flex items-center gap-4 py-3">
                    <div
                      className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-base border-2 shrink-0 ${
                        t.active
                          ? "border-primary bg-primary/20 shadow-[0_0_12px_hsl(155,88%,51%/0.4)]"
                          : t.done
                          ? "border-primary/50 bg-primary/10"
                          : "border-border bg-secondary"
                      }`}
                    >
                      {t.icon}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${t.active ? "text-primary" : t.done ? "text-foreground/70" : "text-muted-foreground"}`}>
                        {t.tier}
                      </p>
                      <p className="text-[11px] font-mono text-muted-foreground">{t.range}</p>
                    </div>
                    {t.active && (
                      <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        CURRENT
                      </span>
                    )}
                    {t.done && (
                      <span className="text-[10px] font-mono text-muted-foreground">✓</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

function StatBlock({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="font-mono text-lg font-bold text-foreground">{value}</p>
      <p className="text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}

export default Impact;
