import { useState } from "react";
import { TerminalCard } from "@/components/terminal-card";
import { Badge } from "@/components/ui/badge";

const chains = [
  { id: "eth", name: "ETH", x: 10, y: 50 },
  { id: "arb", name: "ARB", x: 30, y: 20 },
  { id: "pol", name: "POL", x: 30, y: 80 },
  { id: "sol", name: "SOL", x: 50, y: 50 },
  { id: "bsc", name: "BSC", x: 70, y: 20 },
  { id: "avax", name: "AVAX", x: 70, y: 80 },
  { id: "opt", name: "OPT", x: 90, y: 50 },
];

const routes = [
  { id: "r1", path: ["eth", "arb", "sol", "opt"], status: "active", volume: "2.4M" },
  { id: "r2", path: ["eth", "pol", "sol", "avax"], status: "active", volume: "1.8M" },
  { id: "r3", path: ["eth", "arb", "bsc", "opt"], status: "cooling", volume: "890K" },
];

export default function VoidRouting() {
  const [selectedRoute, setSelectedRoute] = useState<string | null>("r1");
  const activeRoute = routes.find((r) => r.id === selectedRoute);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          VOID_ROUTING
        </h1>
        <span className="text-muted-foreground text-sm">// Stealth cross-chain pathways</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TerminalCard title="NETWORK_TOPOLOGY" testId="card-topology">
            <div className="relative h-80 border border-border rounded-md bg-background/50 overflow-hidden">
              <svg className="absolute inset-0 w-full h-full">
                {activeRoute &&
                  activeRoute.path.slice(0, -1).map((nodeId, idx) => {
                    const fromNode = chains.find((c) => c.id === nodeId);
                    const toNode = chains.find((c) => c.id === activeRoute.path[idx + 1]);
                    if (!fromNode || !toNode) return null;
                    return (
                      <line
                        key={`${nodeId}-${idx}`}
                        x1={`${fromNode.x}%`}
                        y1={`${fromNode.y}%`}
                        x2={`${toNode.x}%`}
                        y2={`${toNode.y}%`}
                        stroke="hsl(142 100% 50%)"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        className="animate-pulse"
                        style={{ animationDelay: `${idx * 200}ms` }}
                      />
                    );
                  })}
              </svg>

              {chains.map((chain) => {
                const isInPath = activeRoute?.path.includes(chain.id);
                return (
                  <div
                    key={chain.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${chain.x}%`, top: `${chain.y}%` }}
                    data-testid={`node-${chain.id}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${
                        isInPath
                          ? "border-primary bg-primary/20 text-primary terminal-glow"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {chain.name}
                    </div>
                  </div>
                );
              })}

              <div className="absolute bottom-4 left-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-0.5 bg-primary" />
                  <span>Active Route</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span>Active Node</span>
                </div>
              </div>
            </div>
          </TerminalCard>
        </div>

        <div className="space-y-6">
          <TerminalCard title="ACTIVE_ROUTES" testId="card-active-routes">
            <div className="space-y-3">
              {routes.map((route) => (
                <button
                  key={route.id}
                  onClick={() => setSelectedRoute(route.id)}
                  className={`w-full p-3 rounded-md border text-left transition-all hover-elevate ${
                    selectedRoute === route.id
                      ? "border-primary bg-primary/10"
                      : "border-border"
                  }`}
                  data-testid={`button-route-${route.id}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground uppercase">
                      Route {route.id.toUpperCase()}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        route.status === "active"
                          ? "text-primary border-primary"
                          : "text-yellow-500 border-yellow-500"
                      }`}
                    >
                      {route.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="text-sm text-foreground font-mono">
                    {route.path.map((p) => p.toUpperCase()).join(" → ")}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Volume: ${route.volume}
                  </div>
                </button>
              ))}
            </div>
          </TerminalCard>

          <TerminalCard title="ROUTE_METRICS" testId="card-route-metrics">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Latency</span>
                <span className="text-foreground">~2.4s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Privacy Level</span>
                <span className="text-primary terminal-glow">MAXIMUM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Relay Nodes</span>
                <span className="text-foreground">4 hops</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Success Rate</span>
                <span className="text-foreground">99.7%</span>
              </div>
            </div>
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
