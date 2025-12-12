import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { TerminalCard } from "@/components/terminal-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Droplets, Check, AlertCircle, Loader2, Minus, Plus } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { FaucetResponse } from "@shared/schema";

export default function SolanaFaucet() {
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState(1);

  const { data: history, isLoading: historyLoading } = useQuery<FaucetResponse[]>({
    queryKey: ["/api/faucet/history"],
  });

  const faucetMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/faucet", { address, amount });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/faucet/history"] });
      setAddress("");
    },
  });

  const handleRequest = () => {
    if (!address.trim()) return;
    faucetMutation.mutate();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          SOLANA_FAUCET
        </h1>
        <span className="text-muted-foreground text-sm">// Devnet test tokens</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TerminalCard title="REQUEST_TOKENS" testId="card-faucet-form">
          <div className="space-y-6">
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-primary mb-4">
                <Droplets className="w-8 h-8 text-primary" />
              </div>
              <div className="text-sm text-muted-foreground">
                Request test SOL for development
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground uppercase">
                {">"} Wallet Address
              </Label>
              <Input
                placeholder="Enter Solana wallet address..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="terminal-input font-mono"
                data-testid="input-wallet-address"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground uppercase">
                {">"} Amount (SOL)
              </Label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setAmount(Math.max(1, amount - 1))}
                  disabled={amount <= 1}
                  data-testid="button-decrease"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <div className="flex-1 text-center">
                  <span className="text-3xl font-bold text-foreground terminal-glow" data-testid="text-amount">
                    {amount}
                  </span>
                  <span className="text-muted-foreground ml-2">SOL</span>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setAmount(Math.min(5, amount + 1))}
                  disabled={amount >= 5}
                  data-testid="button-increase"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="text-xs text-muted-foreground text-center">
                Maximum 5 SOL per request
              </div>
            </div>

            <div className="border border-border rounded-md p-4 text-center font-mono text-xs">
              <pre className="text-primary">
{`╔═══════════════════════════════╗
║   VOID LAYER TEST FAUCET      ║
║   ─────────────────────────   ║
║   Network: Solana Devnet      ║
║   Daily Limit: 10 SOL         ║
╚═══════════════════════════════╝`}
              </pre>
            </div>

            <Button
              onClick={handleRequest}
              disabled={faucetMutation.isPending || !address.trim()}
              className="w-full"
              data-testid="button-request"
            >
              {faucetMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  REQUESTING...
                </>
              ) : (
                <>
                  <Droplets className="w-4 h-4 mr-2" />
                  REQUEST {amount} SOL
                </>
              )}
            </Button>
          </div>
        </TerminalCard>

        <TerminalCard title="RECENT_REQUESTS" testId="card-requests">
          {historyLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full bg-muted" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {!history || history.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No requests yet
                </div>
              ) : (
                history.map((request) => (
                  <div
                    key={request.id}
                    className="p-3 border border-border rounded-md"
                    data-testid={`request-${request.id}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm text-foreground">
                        {request.address}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          request.status === "success"
                            ? "text-primary border-primary"
                            : request.status === "pending"
                            ? "text-yellow-500 border-yellow-500"
                            : "text-destructive border-destructive"
                        }`}
                      >
                        {request.status === "success" && <Check className="w-3 h-3 mr-1" />}
                        {request.status === "pending" && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
                        {request.status === "failed" && <AlertCircle className="w-3 h-3 mr-1" />}
                        {request.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{request.amount} SOL</span>
                      <span>{new Date(request.timestamp).toLocaleTimeString()}</span>
                    </div>
                    {request.txHash && (
                      <div className="mt-2 text-xs text-primary font-mono">
                        TX: {request.txHash}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </TerminalCard>
      </div>
    </div>
  );
}
