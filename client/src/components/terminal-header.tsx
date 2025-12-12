import { useState, useEffect } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { WalletButton } from "@/components/wallet-button";

export function TerminalHeader() {
  const [time, setTime] = useState(new Date());
  const [blockHeight, setBlockHeight] = useState(19847523);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setBlockHeight((prev) => prev + Math.floor(Math.random() * 2));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toISOString().slice(0, 19).replace("T", " ") + " UTC";
  };

  return (
    <header className="flex items-center justify-between gap-4 px-4 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <span className="text-primary" data-testid="text-prompt">[void@layer]$</span>
          <span className="blink-cursor" data-testid="text-cursor">_</span>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs">
        <div className="hidden md:flex items-center gap-2 text-muted-foreground" data-testid="text-time">
          <span className="text-primary">[</span>
          <span>{formatTime(time)}</span>
          <span className="text-primary">]</span>
        </div>
        
        <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-block">
          <span className="text-primary">BLOCK#</span>
          <span className="terminal-glow text-foreground">{blockHeight.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-2" data-testid="status-network">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-primary text-xs">SYNCED</span>
        </div>

        <WalletButton />
      </div>
    </header>
  );
}
