interface TierProgressProps {
  current: number;
  nextThreshold: number;
  currentTier: string;
  nextTier: string;
}

export function TierProgress({
  current,
  nextThreshold,
  currentTier,
  nextTier,
}: TierProgressProps) {
  const progress = Math.min((current / nextThreshold) * 100, 100);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground">
          Evolution Progress
        </span>
        <span className="text-xs font-mono text-primary">
          {progress.toFixed(1)}%
        </span>
      </div>

      <div className="relative h-3 rounded-full bg-secondary overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
          style={{
            width: `${progress}%`,
            background:
              "linear-gradient(90deg, hsl(155, 88%, 51%), hsl(165, 70%, 60%))",
            boxShadow: "0 0 12px hsl(155, 88%, 51% / 0.4)",
          }}
        />
      </div>

      <div className="flex justify-between mt-2 text-xs font-mono text-muted-foreground">
        <span>{currentTier}</span>
        <span>
          {current.toFixed(2)} / {nextThreshold} tonnes
        </span>
        <span>{nextTier}</span>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Burn{" "}
        <span className="text-primary font-mono font-semibold">
          {(nextThreshold - current).toFixed(2)}
        </span>{" "}
        more tonnes to evolve your cNFT to {nextTier} tier.
      </p>
    </div>
  );
}
