import { useQuery } from "@tanstack/react-query";
import { TerminalCard, MetricCard } from "@/components/terminal-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, Shield, Zap, Globe, ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { DashboardStats, Transaction, Route } from "@shared/schema";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/stats"],
    refetchInterval: 5000,
  });

  const { data: transactions, isLoading: txLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: routes, isLoading: routesLoading } = useQuery<Route[]>({
    queryKey: ["/api/routes"],
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          SYSTEM_OVERVIEW
        </h1>
        <span className="text-muted-foreground text-sm">// Real-time metrics</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 w-full bg-card" />
            ))}
          </>
        ) : (
          <>
            <MetricCard
              label="Total Volume (24h)"
              value={stats?.totalVolume || 0}
              prefix="$"
              change="+12.4% from yesterday"
              testId="metric-volume"
            />
            <MetricCard
              label="Active Routes"
              value={stats?.activeRoutes || 0}
              prefix="#"
              change="3 new routes"
              testId="metric-routes"
            />
            <MetricCard
              label="Relay Nodes"
              value={stats?.relayNodes || 0}
              change="99.8% uptime"
              testId="metric-nodes"
            />
            <MetricCard
              label="Privacy Score"
              value={`${stats?.privacyScore || 0}%`}
              change="Maximum anonymity"
              testId="metric-privacy"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TerminalCard title="RECENT_TRANSACTIONS" testId="card-transactions">
          {txLoading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-10 w-full bg-muted" />
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              <div className="grid grid-cols-5 gap-2 text-xs text-muted-foreground pb-2 border-b border-border">
                <span>HASH</span>
                <span>TYPE</span>
                <span>AMOUNT</span>
                <span>STATUS</span>
                <span>PRIVACY</span>
              </div>
              {transactions?.slice(0, 5).map((tx) => (
                <div
                  key={tx.id}
                  className="grid grid-cols-5 gap-2 py-2 text-xs hover-elevate rounded-sm items-center"
                  data-testid={`row-tx-${tx.id}`}
                >
                  <span className="font-mono text-foreground">{tx.hash}</span>
                  <span className="text-muted-foreground">{tx.type.replace(/_/g, " ")}</span>
                  <span className="text-foreground">{tx.amount} {tx.asset}</span>
                  <span>
                    {tx.status === "success" && (
                      <Badge variant="outline" className="text-primary border-primary text-[10px] px-1.5">
                        SUCCESS
                      </Badge>
                    )}
                    {tx.status === "pending" && (
                      <Badge variant="outline" className="text-yellow-500 border-yellow-500 text-[10px] px-1.5">
                        PENDING
                      </Badge>
                    )}
                    {tx.status === "failed" && (
                      <Badge variant="outline" className="text-destructive border-destructive text-[10px] px-1.5">
                        FAILED
                      </Badge>
                    )}
                  </span>
                  <span className="text-primary terminal-glow">{tx.privacyScore.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          )}
        </TerminalCard>

        <TerminalCard title="ACTIVE_ROUTES" testId="card-routes">
          {routesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full bg-muted" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {routes?.map((route) => (
                <div
                  key={route.id}
                  className="flex items-center justify-between p-3 border border-border rounded-md hover-elevate"
                  data-testid={`route-${route.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-foreground">{route.from}</span>
                      <ArrowUpRight className="w-3 h-3 text-primary" />
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: route.hops }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowDownRight className="w-3 h-3 text-primary" />
                      <span className="text-sm text-foreground">{route.to}</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${
                      route.status === "active"
                        ? "text-primary border-primary"
                        : "text-yellow-500 border-yellow-500"
                    }`}
                  >
                    {route.status === "active" ? "ACTIVE" : "COOLING"}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </TerminalCard>
      </div>

      <TerminalCard title="NETWORK_STATUS" testId="card-network">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3 border border-border rounded-md">
            <Activity className="w-5 h-5 text-primary" />
            <div>
              <div className="text-xs text-muted-foreground">Ethereum</div>
              <div className="text-sm text-foreground terminal-glow">ONLINE</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md">
            <Shield className="w-5 h-5 text-primary" />
            <div>
              <div className="text-xs text-muted-foreground">Solana</div>
              <div className="text-sm text-foreground terminal-glow">ONLINE</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md">
            <Zap className="w-5 h-5 text-primary" />
            <div>
              <div className="text-xs text-muted-foreground">Arbitrum</div>
              <div className="text-sm text-foreground terminal-glow">ONLINE</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md">
            <Globe className="w-5 h-5 text-primary" />
            <div>
              <div className="text-xs text-muted-foreground">Polygon</div>
              <div className="text-sm text-foreground terminal-glow">ONLINE</div>
            </div>
          </div>
        </div>
      </TerminalCard>
    </div>
  );
}
