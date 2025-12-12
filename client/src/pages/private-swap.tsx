import { useState } from "react";
import { TerminalCard } from "@/components/terminal-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowDown, Repeat, Shield, Lock, TrendingUp, Loader2 } from "lucide-react";

const tokens = [
  { value: "eth", label: "ETH", balance: "12.458" },
  { value: "usdc", label: "USDC", balance: "4,521.00" },
  { value: "usdt", label: "USDT", balance: "2,100.00" },
  { value: "btc", label: "WBTC", balance: "0.245" },
  { value: "sol", label: "SOL", balance: "89.32" },
];

export default function PrivateSwap() {
  const [fromToken, setFromToken] = useState("eth");
  const [toToken, setToToken] = useState("usdc");
  const [fromAmount, setFromAmount] = useState("");
  const [isSwapping, setIsSwapping] = useState(false);

  const selectedFromToken = tokens.find((t) => t.value === fromToken);
  const selectedToToken = tokens.find((t) => t.value === toToken);

  const estimatedOutput = fromAmount
    ? (parseFloat(fromAmount) * 2150.45).toFixed(2)
    : "0.00";

  const handleSwap = () => {
    setIsSwapping(true);
    setTimeout(() => {
      setIsSwapping(false);
      setFromAmount("");
    }, 2500);
  };

  const swapTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          PRIVATE_SWAP
        </h1>
        <span className="text-muted-foreground text-sm">// Anonymous token exchange</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TerminalCard title="SWAP_INTERFACE" testId="card-swap-form">
            <div className="space-y-4">
              <div className="p-4 border border-border rounded-md space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-muted-foreground uppercase">
                    {">"} From
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    Balance: {selectedFromToken?.balance}
                  </span>
                </div>
                <div className="flex gap-4">
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    className="terminal-input flex-1 text-xl"
                    data-testid="input-from-amount"
                  />
                  <Select value={fromToken} onValueChange={setFromToken}>
                    <SelectTrigger className="w-32 terminal-input" data-testid="select-from-token">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {tokens.map((token) => (
                        <SelectItem key={token.value} value={token.value}>
                          {token.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFromAmount(selectedFromToken?.balance || "")}
                  className="text-xs text-primary"
                  data-testid="button-max"
                >
                  MAX
                </Button>
              </div>

              <div className="flex justify-center -my-2 relative z-10">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={swapTokens}
                  className="rounded-full border-border"
                  data-testid="button-swap-tokens"
                >
                  <ArrowDown className="w-4 h-4" />
                </Button>
              </div>

              <div className="p-4 border border-border rounded-md space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-muted-foreground uppercase">
                    {">"} To
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    Balance: {selectedToToken?.balance}
                  </span>
                </div>
                <div className="flex gap-4">
                  <div className="terminal-input flex-1 text-xl flex items-center px-3" data-testid="text-output">
                    <span className="text-foreground">{estimatedOutput}</span>
                  </div>
                  <Select value={toToken} onValueChange={setToToken}>
                    <SelectTrigger className="w-32 terminal-input" data-testid="select-to-token">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {tokens.map((token) => (
                        <SelectItem key={token.value} value={token.value}>
                          {token.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="p-4 border border-border rounded-md space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rate</span>
                  <span className="text-foreground">1 ETH = 2,150.45 USDC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price Impact</span>
                  <span className="text-primary">{"<"}0.01%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Privacy Fee</span>
                  <span className="text-foreground">0.1%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Slippage</span>
                  <span className="text-foreground">0.5%</span>
                </div>
              </div>

              <Button
                onClick={handleSwap}
                disabled={isSwapping || !fromAmount}
                className="w-full"
                data-testid="button-execute-swap"
              >
                {isSwapping ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    EXECUTING PRIVATE SWAP...
                  </>
                ) : (
                  <>
                    <Repeat className="w-4 h-4 mr-2" />
                    EXECUTE PRIVATE SWAP
                  </>
                )}
              </Button>
            </div>
          </TerminalCard>
        </div>

        <div className="space-y-6">
          <TerminalCard title="PRIVACY_STATUS" testId="card-privacy-status">
            <div className="space-y-4">
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-primary mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground terminal-glow" data-testid="text-privacy-score">
                  MAXIMUM
                </div>
                <div className="text-xs text-muted-foreground">Privacy Level</div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Intent Hidden</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Amount Obfuscated</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Trade Pattern Randomized</span>
                </div>
              </div>
            </div>
          </TerminalCard>

          <TerminalCard title="LIQUIDITY_SOURCES" testId="card-liquidity">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between p-2 border border-border rounded-md">
                <span className="text-muted-foreground">Void Pool</span>
                <span className="text-primary">45%</span>
              </div>
              <div className="flex items-center justify-between p-2 border border-border rounded-md">
                <span className="text-muted-foreground">Shadow DEX</span>
                <span className="text-primary">32%</span>
              </div>
              <div className="flex items-center justify-between p-2 border border-border rounded-md">
                <span className="text-muted-foreground">Relay Mesh</span>
                <span className="text-primary">23%</span>
              </div>
            </div>
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
