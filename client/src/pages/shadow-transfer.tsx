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
import { ArrowDown, Shield, Eye, EyeOff, Lock } from "lucide-react";

const chains = [
  { value: "ethereum", label: "Ethereum" },
  { value: "solana", label: "Solana" },
  { value: "arbitrum", label: "Arbitrum" },
  { value: "polygon", label: "Polygon" },
  { value: "bsc", label: "BSC" },
  { value: "avalanche", label: "Avalanche" },
];

export default function ShadowTransfer() {
  const [fromChain, setFromChain] = useState("ethereum");
  const [toChain, setToChain] = useState("arbitrum");
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [showRecipient, setShowRecipient] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTransfer = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          SHADOW_TRANSFER
        </h1>
        <span className="text-muted-foreground text-sm">// Private cross-chain transactions</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TerminalCard title="INITIATE_TRANSFER" testId="card-transfer-form">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-xs text-muted-foreground uppercase">
                  {">"} Source Chain
                </Label>
                <Select value={fromChain} onValueChange={setFromChain}>
                  <SelectTrigger className="terminal-input" data-testid="select-from-chain">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {chains.map((chain) => (
                      <SelectItem key={chain.value} value={chain.value}>
                        {chain.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center">
                <div className="p-2 rounded-full border border-border">
                  <ArrowDown className="w-4 h-4 text-primary" />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-xs text-muted-foreground uppercase">
                  {">"} Destination Chain
                </Label>
                <Select value={toChain} onValueChange={setToChain}>
                  <SelectTrigger className="terminal-input" data-testid="select-to-chain">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {chains.map((chain) => (
                      <SelectItem key={chain.value} value={chain.value}>
                        {chain.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-xs text-muted-foreground uppercase">
                  {">"} Amount (ETH)
                </Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="terminal-input"
                  data-testid="input-amount"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-xs text-muted-foreground uppercase flex items-center gap-2">
                  {">"} Recipient Address
                  <button
                    onClick={() => setShowRecipient(!showRecipient)}
                    className="text-primary"
                    data-testid="button-toggle-recipient"
                  >
                    {showRecipient ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  </button>
                </Label>
                <Input
                  type={showRecipient ? "text" : "password"}
                  placeholder="0x..."
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="terminal-input"
                  data-testid="input-recipient"
                />
              </div>

              <Button
                onClick={handleTransfer}
                disabled={isProcessing || !amount || !recipient}
                className="w-full"
                data-testid="button-transfer"
              >
                {isProcessing ? (
                  <>
                    <span className="mr-2">PROCESSING</span>
                    <span className="animate-pulse">...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    EXECUTE SHADOW TRANSFER
                  </>
                )}
              </Button>
            </div>
          </TerminalCard>
        </div>

        <div className="space-y-6">
          <TerminalCard title="PRIVACY_FEATURES" testId="card-privacy">
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <div className="text-foreground">Zero-Knowledge Proofs</div>
                  <div className="text-xs text-muted-foreground">
                    Transactions verified without revealing data
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <div className="text-foreground">Amount Obfuscation</div>
                  <div className="text-xs text-muted-foreground">
                    Transfer amounts are cryptographically hidden
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <EyeOff className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <div className="text-foreground">Address Unlinkability</div>
                  <div className="text-xs text-muted-foreground">
                    Source and destination addresses are not correlated
                  </div>
                </div>
              </div>
            </div>
          </TerminalCard>

          <TerminalCard title="ESTIMATED_FEES" testId="card-fees">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Fee</span>
                <span className="text-foreground">0.0012 ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Privacy Premium</span>
                <span className="text-foreground">0.0008 ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Relay Fee</span>
                <span className="text-foreground">0.0005 ETH</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-medium">
                <span className="text-foreground">Total</span>
                <span className="text-primary terminal-glow">0.0025 ETH</span>
              </div>
            </div>
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
