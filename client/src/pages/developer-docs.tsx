import { useState } from "react";
import { TerminalCard } from "@/components/terminal-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Code,
  Copy,
  Check,
  Terminal,
  Zap,
  Shield,
  Route,
  Repeat,
} from "lucide-react";

const codeExamples = {
  install: `npm install @voidlayer/sdk @solana/web3.js`,
  init: `import { VoidLayer } from '@voidlayer/sdk';
import { Connection, clusterApiUrl } from '@solana/web3.js';

const connection = new Connection(clusterApiUrl('mainnet-beta'));
const voidLayer = new VoidLayer({
  apiKey: process.env.VOID_API_KEY,
  network: 'solana-mainnet', // or 'solana-devnet'
  connection,
});`,
  shadowTransfer: `// Execute a shadow transfer from Solana
const transfer = await voidLayer.shadowTransfer({
  fromChain: 'solana',
  toChain: 'ethereum',
  amount: '10.5',
  asset: 'SOL',
  recipient: '0x...',
  privacyLevel: 'maximum',
});

console.log('Transfer ID:', transfer.id);
console.log('Privacy Score:', transfer.privacyScore);
console.log('Solana Signature:', transfer.signature);`,
  privateSwap: `// Execute a private swap on Solana
const swap = await voidLayer.privateSwap({
  fromToken: 'SOL',
  toToken: 'USDC',
  amount: '5.0',
  slippage: 0.5,
  hideIntent: true,
  useJupiter: true,
});

console.log('Swap executed:', swap.signature);
console.log('Received:', swap.outputAmount, 'USDC');`,
  zkProof: `// Generate and verify ZK proof on Solana
const proof = await voidLayer.generateProof({
  transactionId: 'tx-001',
  proofType: 'groth16',
  chain: 'solana',
});

const isValid = await voidLayer.verifyProof(proof.id);
console.log('Proof valid:', isValid);
console.log('On-chain verification:', proof.onChainVerified);`,
  routeOptimize: `// Optimize cross-chain route from Solana
const route = await voidLayer.optimizeRoute({
  fromChain: 'solana',
  toChain: 'arbitrum',
  amount: '100',
  asset: 'USDC',
  prioritize: 'privacy', // or 'speed', 'cost'
});

console.log('Recommended path:', route.path);
console.log('Expected hops:', route.hops);
console.log('Privacy score:', route.privacyScore);
console.log('Bridge provider:', route.bridge);`,
  relayStatus: `// Monitor Solana relay mesh
const nodes = await voidLayer.getRelayNodes({ chain: 'solana' });
const health = await voidLayer.getNetworkHealth();

console.log('Solana nodes:', health.solanaNodes);
console.log('Avg latency:', health.overallLatency);

// Subscribe to real-time Solana updates
voidLayer.subscribeToRelayUpdates((update) => {
  console.log('Node update:', update);
}, { chain: 'solana' });`,
};

const endpoints = [
  { method: "GET", path: "/api/stats", description: "Dashboard statistics" },
  { method: "GET", path: "/api/transactions", description: "Transaction history with filters" },
  { method: "GET", path: "/api/transactions/analytics", description: "Privacy-preserving analytics" },
  { method: "POST", path: "/api/transfer", description: "Execute shadow transfer" },
  { method: "POST", path: "/api/swap", description: "Execute private swap" },
  { method: "GET", path: "/api/routes", description: "Active void routes" },
  { method: "POST", path: "/api/routes/optimize", description: "Optimize cross-chain route" },
  { method: "GET", path: "/api/relay-nodes", description: "Relay mesh nodes" },
  { method: "GET", path: "/api/network-health", description: "Network health metrics" },
  { method: "GET", path: "/api/zk-proofs", description: "ZK proof history" },
  { method: "POST", path: "/api/zk-proofs/generate", description: "Generate ZK proof" },
  { method: "POST", path: "/api/zk-proofs/verify", description: "Verify ZK proof" },
  { method: "POST", path: "/api/faucet", description: "Request test tokens" },
  { method: "POST", path: "/api/chat", description: "AI Assistant chat" },
];

export default function DeveloperDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, key: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(key);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({ code, title, keyName }: { code: string; title: string; keyName: string }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground uppercase">{title}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => copyToClipboard(code, keyName)}
          data-testid={`button-copy-${keyName}`}
        >
          {copiedCode === keyName ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div className="p-3 bg-background rounded-md border border-border overflow-x-auto">
        <pre className="text-xs font-mono text-foreground whitespace-pre">{code}</pre>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          DEVELOPER_DOCS
        </h1>
        <span className="text-muted-foreground text-sm">// SDK & API reference</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TerminalCard title="QUICK_START" testId="card-quick-start">
            <div className="space-y-6">
              <div className="flex items-center gap-3 p-4 border border-primary/30 rounded-md bg-primary/5">
                <Terminal className="w-6 h-6 text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">Void Layer SDK</div>
                  <div className="text-xs text-muted-foreground">
                    Privacy-first cross-chain infrastructure for developers
                  </div>
                </div>
              </div>

              <CodeBlock code={codeExamples.install} title="Installation" keyName="install" />
              <CodeBlock code={codeExamples.init} title="Initialize SDK" keyName="init" />
            </div>
          </TerminalCard>

          <TerminalCard title="CODE_EXAMPLES" testId="card-examples">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Shadow Transfer</span>
                  </div>
                  <CodeBlock
                    code={codeExamples.shadowTransfer}
                    title="Execute private cross-chain transfer"
                    keyName="shadowTransfer"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Repeat className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Private Swap</span>
                  </div>
                  <CodeBlock
                    code={codeExamples.privateSwap}
                    title="Execute anonymous token swap"
                    keyName="privateSwap"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">ZK Proof Generation</span>
                  </div>
                  <CodeBlock
                    code={codeExamples.zkProof}
                    title="Generate and verify zero-knowledge proof"
                    keyName="zkProof"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Route className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Route Optimization</span>
                  </div>
                  <CodeBlock
                    code={codeExamples.routeOptimize}
                    title="Find optimal cross-chain path"
                    keyName="routeOptimize"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Code className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Relay Mesh Monitoring</span>
                  </div>
                  <CodeBlock
                    code={codeExamples.relayStatus}
                    title="Monitor network health"
                    keyName="relayStatus"
                  />
                </div>
              </div>
            </ScrollArea>
          </TerminalCard>
        </div>

        <div className="space-y-6">
          <TerminalCard title="API_REFERENCE" testId="card-api-reference">
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {endpoints.map((endpoint, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2 border border-border rounded-md"
                    data-testid={`endpoint-${idx}`}
                  >
                    <Badge
                      variant="outline"
                      className={`text-[10px] font-mono ${
                        endpoint.method === "GET"
                          ? "text-primary border-primary"
                          : "text-yellow-500 border-yellow-500"
                      }`}
                    >
                      {endpoint.method}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <div className="font-mono text-xs text-foreground truncate">
                        {endpoint.path}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {endpoint.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TerminalCard>

          <TerminalCard title="FEATURES" testId="card-features">
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Zero-knowledge proof generation</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Cross-chain shadow transfers</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Private token swaps</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Route optimization API</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Real-time relay monitoring</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>WebSocket subscriptions</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>TypeScript support</span>
              </div>
            </div>
          </TerminalCard>

          <TerminalCard title="SUPPORT" testId="card-support">
            <div className="space-y-4">
              <div className="p-3 border border-border rounded-md">
                <div className="text-xs text-muted-foreground mb-1">Discord</div>
                <div className="text-sm text-foreground font-mono">discord.gg/voidlayer</div>
              </div>
              <div className="p-3 border border-border rounded-md">
                <div className="text-xs text-muted-foreground mb-1">GitHub</div>
                <div className="text-sm text-foreground font-mono">github.com/voidlayer/sdk</div>
              </div>
              <div className="p-3 border border-border rounded-md">
                <div className="text-xs text-muted-foreground mb-1">Email</div>
                <div className="text-sm text-foreground font-mono">dev@voidlayer.xyz</div>
              </div>
            </div>
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
