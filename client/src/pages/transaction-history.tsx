import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TerminalCard, MetricCard } from "@/components/terminal-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  RefreshCw,
  Shield,
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import type { Transaction, TransactionAnalytics } from "@shared/schema";

const typeLabels: Record<string, string> = {
  shadow_transfer: "Shadow Transfer",
  cross_chain: "Cross-Chain",
  private_swap: "Private Swap",
  void_route: "Void Route",
  zk_settlement: "ZK Settlement",
};

export default function TransactionHistory() {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [chainFilter, setChainFilter] = useState<string>("all");

  const buildQueryKey = () => {
    const params: string[] = ["/api/transactions"];
    const queryParams: string[] = [];
    if (typeFilter !== "all") queryParams.push(`type=${typeFilter}`);
    if (statusFilter !== "all") queryParams.push(`status=${statusFilter}`);
    if (chainFilter !== "all") queryParams.push(`chain=${chainFilter}`);
    if (queryParams.length) {
      return [`${params[0]}?${queryParams.join("&")}`];
    }
    return params;
  };

  const { data: transactions, isLoading: txLoading, refetch } = useQuery<Transaction[]>({
    queryKey: buildQueryKey(),
  });

  const { data: analytics, isLoading: analyticsLoading } = useQuery<TransactionAnalytics>({
    queryKey: ["/api/transactions/analytics"],
  });

  const chains = ["Ethereum", "Solana", "Arbitrum", "Polygon", "BSC", "Avalanche", "Optimism"];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          TRANSACTION_HISTORY
        </h1>
        <span className="text-muted-foreground text-sm">// Privacy-preserving analytics</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 w-full bg-card" />
            ))}
          </>
        ) : (
          <>
            <MetricCard
              label="Total Transactions"
              value={analytics?.totalTransactions || 0}
              prefix="#"
              change="All time"
              testId="metric-total-tx"
            />
            <MetricCard
              label="Success Rate"
              value={`${(analytics?.successRate || 0).toFixed(1)}%`}
              change="Transaction success"
              testId="metric-success-rate"
            />
            <MetricCard
              label="Avg Privacy Score"
              value={`${(analytics?.averagePrivacyScore || 0).toFixed(1)}%`}
              change="Privacy preserved"
              testId="metric-privacy-score"
            />
            <MetricCard
              label="Total Volume"
              value={analytics?.totalVolume || "$0"}
              change="24h volume"
              testId="metric-volume"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <TerminalCard title="FILTERS" testId="card-filters">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Type:</span>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-36 terminal-input" data-testid="select-type-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="shadow_transfer">Shadow Transfer</SelectItem>
                    <SelectItem value="cross_chain">Cross-Chain</SelectItem>
                    <SelectItem value="private_swap">Private Swap</SelectItem>
                    <SelectItem value="void_route">Void Route</SelectItem>
                    <SelectItem value="zk_settlement">ZK Settlement</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Status:</span>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32 terminal-input" data-testid="select-status-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Chain:</span>
                <Select value={chainFilter} onValueChange={setChainFilter}>
                  <SelectTrigger className="w-32 terminal-input" data-testid="select-chain-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Chains</SelectItem>
                    {chains.map((chain) => (
                      <SelectItem key={chain} value={chain}>
                        {chain}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                data-testid="button-refresh"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </TerminalCard>

          <TerminalCard title="TRANSACTION_LOG" testId="card-transactions">
            <ScrollArea className="h-[400px]">
              {txLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-16 w-full bg-muted" />
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {transactions?.map((tx) => (
                    <div
                      key={tx.id}
                      className="p-3 border border-border rounded-md hover-elevate"
                      data-testid={`row-tx-${tx.id}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm text-foreground">{tx.hash}</span>
                          <Badge
                            variant="outline"
                            className="text-[10px] text-muted-foreground border-border"
                          >
                            {typeLabels[tx.type] || tx.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          {tx.status === "success" && (
                            <Badge variant="outline" className="text-primary border-primary text-[10px]">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              SUCCESS
                            </Badge>
                          )}
                          {tx.status === "pending" && (
                            <Badge variant="outline" className="text-yellow-500 border-yellow-500 text-[10px]">
                              <Clock className="w-3 h-3 mr-1" />
                              PENDING
                            </Badge>
                          )}
                          {tx.status === "failed" && (
                            <Badge variant="outline" className="text-destructive border-destructive text-[10px]">
                              <XCircle className="w-3 h-3 mr-1" />
                              FAILED
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-4">
                          <span className="text-foreground font-medium">
                            {tx.amount} {tx.asset}
                          </span>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <span>{tx.fromChain}</span>
                            {tx.toChain && (
                              <>
                                <ArrowUpRight className="w-3 h-3 text-primary" />
                                <span>{tx.toChain}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Shield className="w-3 h-3 text-primary" />
                            <span className="text-primary terminal-glow">
                              {tx.privacyScore.toFixed(1)}%
                            </span>
                          </div>
                          <span className="text-muted-foreground">
                            {tx.relayHops} hops
                          </span>
                          <span className="text-muted-foreground">
                            {new Date(tx.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TerminalCard>
        </div>

        <div className="space-y-6">
          <TerminalCard title="PRIVACY_DISTRIBUTION" testId="card-privacy-dist">
            {analyticsLoading ? (
              <Skeleton className="h-32 w-full bg-muted" />
            ) : (
              <div className="space-y-3">
                {analytics?.privacyScoreDistribution?.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{item.range}</span>
                      <span className="text-foreground">{item.count} txs</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{
                          width: `${(item.count / (analytics?.totalTransactions || 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TerminalCard>

          <TerminalCard title="BY_TYPE" testId="card-by-type">
            {analyticsLoading ? (
              <Skeleton className="h-32 w-full bg-muted" />
            ) : (
              <div className="space-y-2">
                {Object.entries(analytics?.transactionsByType || {}).map(([type, count]) => (
                  <div
                    key={type}
                    className="flex items-center justify-between p-2 border border-border rounded-md"
                  >
                    <span className="text-xs text-muted-foreground">
                      {typeLabels[type] || type}
                    </span>
                    <span className="text-sm text-foreground font-mono">{count}</span>
                  </div>
                ))}
              </div>
            )}
          </TerminalCard>

          <TerminalCard title="BY_CHAIN" testId="card-by-chain">
            {analyticsLoading ? (
              <Skeleton className="h-32 w-full bg-muted" />
            ) : (
              <div className="space-y-2">
                {Object.entries(analytics?.transactionsByChain || {})
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 6)
                  .map(([chain, count]) => (
                    <div
                      key={chain}
                      className="flex items-center justify-between p-2 border border-border rounded-md"
                    >
                      <span className="text-xs text-muted-foreground">{chain}</span>
                      <span className="text-sm text-foreground font-mono">{count}</span>
                    </div>
                  ))}
              </div>
            )}
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
