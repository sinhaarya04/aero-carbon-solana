import { motion } from "framer-motion";

interface CarbonSeedlingProps {
  tier: "Seedling" | "Sapling" | "Oak" | "Sequoia";
  burnedTonnes: number;
}

const tierConfig = {
  Seedling: { color: "hsl(155, 88%, 51%)", rings: 2, scale: 0.7, next: 1 },
  Sapling: { color: "hsl(155, 80%, 55%)", rings: 3, scale: 0.85, next: 10 },
  Oak: { color: "hsl(160, 70%, 50%)", rings: 4, scale: 1, next: 100 },
  Sequoia: { color: "hsl(165, 70%, 60%)", rings: 5, scale: 1.15, next: 1000 },
};

export function CarbonSeedling({ tier, burnedTonnes }: CarbonSeedlingProps) {
  const config = tierConfig[tier];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Background pulsing glow */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 200,
            height: 200,
            background: `radial-gradient(circle, ${config.color.replace(")", " / 0.25)")} 0%, ${config.color.replace(")", " / 0.08)")} 40%, transparent 70%)`,
            filter: "blur(20px)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.9, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Glow rings */}
        {Array.from({ length: config.rings }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{
              borderColor: config.color,
              opacity: 0.1 + i * 0.05,
              width: `${100 + i * 40}px`,
              height: `${100 + i * 40}px`,
            }}
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.1 + i * 0.05, 0.2 + i * 0.05, 0.1 + i * 0.05],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Core tree */}
        <motion.div
          className="relative z-10 flex flex-col items-center"
          animate={{ scale: [config.scale, config.scale * 1.03, config.scale] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Canopy */}
          <svg width="100" height="120" viewBox="0 0 100 120">
            {/* Trunk */}
            <rect x="44" y="75" width="12" height="40" rx="3" fill="hsl(30, 40%, 25%)" />
            {/* Tree layers */}
            <motion.polygon
              points="50,5 15,50 85,50"
              fill={config.color}
              fillOpacity={0.9}
              animate={{ fillOpacity: [0.7, 0.95, 0.7] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.polygon
              points="50,25 10,70 90,70"
              fill={config.color}
              fillOpacity={0.7}
              animate={{ fillOpacity: [0.5, 0.75, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
            <motion.polygon
              points="50,45 5,90 95,90"
              fill={config.color}
              fillOpacity={0.5}
              animate={{ fillOpacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
            />
          </svg>

          {/* Floating particles */}
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                backgroundColor: config.color,
                width: i % 3 === 0 ? 3 : 2,
                height: i % 3 === 0 ? 3 : 2,
              }}
              initial={{
                x: Math.random() * 80 - 40,
                y: Math.random() * 60 - 10,
                opacity: 0,
              }}
              animate={{
                y: [Math.random() * 50 - 10, -80 - Math.random() * 30],
                opacity: [0, 0.9, 0],
                x: [Math.random() * 80 - 40, Math.random() * 100 - 50],
              }}
              transition={{
                duration: 3.5 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Tier label */}
      <div className="mt-4 text-center">
        <span
          className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold border"
          style={{
            color: config.color,
            borderColor: config.color,
            backgroundColor: `${config.color.replace(")", " / 0.1)")}`,
            boxShadow: `0 0 20px ${config.color.replace(")", " / 0.2)")}`,
          }}
        >
          {tier} Tier
        </span>
        <p className="mt-2 text-xs font-mono text-muted-foreground">
          {burnedTonnes.toFixed(2)} tonnes retired
        </p>
      </div>
    </div>
  );
}
