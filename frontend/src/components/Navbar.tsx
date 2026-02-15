import { Link, useLocation } from "react-router-dom";
import { Wind, Activity } from "lucide-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Swap", path: "/swap" },
  { label: "Impact", path: "/impact" },
];

export function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <Wind className="h-6 w-6 text-primary transition-transform group-hover:rotate-12" />
            <span className="text-lg font-bold tracking-tight text-foreground">
              Aero
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-secondary font-mono text-xs text-primary">
            <Activity className="h-3 w-3 animate-pulse-glow" />
            <span>Solana Mainnet</span>
          </div>

          <WalletMultiButton className="wallet-adapter-button-trigger" />
        </div>
      </div>
    </header>
  );
}
