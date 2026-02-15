import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const bids = Array.from({ length: 20 }, (_, i) => ({
  price: (0.08 - i * 0.001).toFixed(4),
  depth: Math.floor(5000 + i * 2000 + Math.random() * 1000),
})).reverse();

const asks = Array.from({ length: 20 }, (_, i) => ({
  price: (0.081 + i * 0.001).toFixed(4),
  depth: Math.floor(5000 + i * 1800 + Math.random() * 1000),
}));

const depthData = [
  ...bids.map((b) => ({ price: parseFloat(b.price), bid: b.depth, ask: 0 })),
  ...asks.map((a) => ({ price: parseFloat(a.price), bid: 0, ask: a.depth })),
];

export function DepthChart() {
  return (
    <div className="glass-card p-6 w-full max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">
          $CARBON / $USDC Depth
        </h3>
        <span className="font-mono text-xs text-primary">Spread: 0.12%</span>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={depthData}>
          <defs>
            <linearGradient id="bidGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(155, 88%, 51%)" stopOpacity={0.6} />
              <stop offset="50%" stopColor="hsl(155, 88%, 51%)" stopOpacity={0.2} />
              <stop offset="100%" stopColor="hsl(155, 88%, 51%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="askGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.6} />
              <stop offset="50%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.2} />
              <stop offset="100%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="price"
            tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 9, fontFamily: "JetBrains Mono" }}
            axisLine={{ stroke: "hsl(220, 20%, 16%)" }}
            tickLine={false}
            tickFormatter={(v) => v.toFixed(3)}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(220, 40%, 7%)",
              border: "1px solid hsl(220, 20%, 20%)",
              borderRadius: "8px",
              fontFamily: "JetBrains Mono",
              fontSize: "11px",
              color: "hsl(210, 40%, 92%)",
            }}
          />
          <Area
            type="stepAfter"
            dataKey="bid"
            stroke="hsl(155, 88%, 51%)"
            fill="url(#bidGrad)"
            strokeWidth={1.5}
          />
          <Area
            type="stepAfter"
            dataKey="ask"
            stroke="hsl(0, 84%, 60%)"
            fill="url(#askGrad)"
            strokeWidth={1.5}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Mini order book */}
      <div className="mt-4 grid grid-cols-2 gap-4 text-[10px] font-mono">
        <div>
          <p className="text-muted-foreground mb-1.5 text-[11px]">Bids</p>
          {bids.slice(-5).reverse().map((b, i) => (
            <div key={i} className="flex justify-between py-0.5">
              <span className="text-primary">{b.price}</span>
              <span className="text-muted-foreground">{b.depth.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div>
          <p className="text-muted-foreground mb-1.5 text-[11px]">Asks</p>
          {asks.slice(0, 5).map((a, i) => (
            <div key={i} className="flex justify-between py-0.5">
              <span className="text-destructive">{a.price}</span>
              <span className="text-muted-foreground">{a.depth.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
