import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, "0")}:00`,
  burns: Math.floor(800 + Math.sin(i / 3) * 300 + Math.random() * 200),
  volume: Math.floor(12000 + Math.cos(i / 4) * 5000 + Math.random() * 3000),
}));

export function BurnVelocityChart() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-foreground">
            Protocol Carbon Burn Velocity
          </h3>
          <p className="text-xs text-muted-foreground">Last 24 hours</p>
        </div>
        <div className="flex gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Burns/hr
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Volume ($)
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="burnGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(155, 88%, 51%)" stopOpacity={0.7} />
              <stop offset="40%" stopColor="hsl(155, 88%, 51%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(155, 88%, 51%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(165, 70%, 60%)" stopOpacity={0.5} />
              <stop offset="40%" stopColor="hsl(165, 70%, 60%)" stopOpacity={0.15} />
              <stop offset="100%" stopColor="hsl(165, 70%, 60%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="hsl(220, 20%, 16%)" strokeDasharray="3 3" />
          <XAxis
            dataKey="hour"
            tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10, fontFamily: "JetBrains Mono" }}
            axisLine={{ stroke: "hsl(220, 20%, 16%)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(220, 40%, 7%)",
              border: "1px solid hsl(220, 20%, 20%)",
              borderRadius: "8px",
              fontFamily: "JetBrains Mono",
              fontSize: "12px",
              color: "hsl(210, 40%, 92%)",
            }}
          />
          <Area
            type="monotone"
            dataKey="burns"
            stroke="hsl(155, 88%, 51%)"
            strokeWidth={2}
            fill="url(#burnGrad)"
          />
          <Area
            type="monotone"
            dataKey="volume"
            stroke="hsl(165, 70%, 60%)"
            strokeWidth={1.5}
            fill="url(#volGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
