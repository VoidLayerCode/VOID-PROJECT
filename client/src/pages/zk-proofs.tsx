import { useQuery } from "@tanstack/react-query";
import { TerminalCard, MetricCard } from "@/components/terminal-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Shield,
  CheckCircle,
  Clock,
  XCircle,
  Lock,
  Zap,
  Eye,
  FileCheck,
} from "lucide-react";
import type { ZKProof } from "@shared/schema";

const proofTypeLabels: Record<string, { name: string; color: string }> = {
  groth16: { name: "Groth16", color: "text-primary border-primary" },
  plonk: { name: "PLONK", color: "text-blue-400 border-blue-400" },
  stark: { name: "STARK", color: "text-purple-400 border-purple-400" },
};

export default function ZKProofs() {
  const { data: proofs, isLoading } = useQuery<ZKProof[]>({
    queryKey: ["/api/zk-proofs"],
    refetchInterval: 5000,
  });

  const verifiedProofs = proofs?.filter((p) => p.verificationTime) || [];
  const avgTime = verifiedProofs.length > 0
    ? verifiedProofs.reduce((sum, p) => sum + (p.verificationTime || 0), 0) / verifiedProofs.length
    : 0;

  const stats = {
    totalProofs: proofs?.length || 0,
    verified: proofs?.filter((p) => p.status === "verified").length || 0,
    generating: proofs?.filter((p) => p.status === "generating").length || 0,
    avgVerificationTime: avgTime,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          ZK_PROOFS
        </h1>
        <span className="text-muted-foreground text-sm">// Zero-knowledge verification</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Proofs"
          value={stats.totalProofs}
          prefix="#"
          change="Generated proofs"
          testId="metric-total-proofs"
        />
        <MetricCard
          label="Verified"
          value={stats.verified}
          change="Successfully verified"
          testId="metric-verified"
        />
        <MetricCard
          label="Generating"
          value={stats.generating}
          change="In progress"
          testId="metric-generating"
        />
        <MetricCard
          label="Avg Verification"
          value={`${stats.avgVerificationTime.toFixed(0)}ms`}
          change="Proof verification time"
          testId="metric-avg-time"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TerminalCard title="PROOF_LOG" testId="card-proofs">
            <ScrollArea className="h-[500px]">
              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-28 w-full bg-muted" />
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {proofs?.map((proof) => (
                    <div
                      key={proof.id}
                      className="p-4 border border-border rounded-md hover-elevate"
                      data-testid={`proof-${proof.id}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5 text-primary" />
                          <span className="font-mono text-sm text-foreground">
                            {proof.id}
                          </span>
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${proofTypeLabels[proof.proofType]?.color || ""}`}
                          >
                            {proofTypeLabels[proof.proofType]?.name || proof.proofType}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          {proof.status === "verified" && (
                            <Badge variant="outline" className="text-primary border-primary text-[10px]">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              VERIFIED
                            </Badge>
                          )}
                          {proof.status === "generating" && (
                            <Badge variant="outline" className="text-yellow-500 border-yellow-500 text-[10px]">
                              <Clock className="w-3 h-3 mr-1 animate-spin" />
                              GENERATING
                            </Badge>
                          )}
                          {proof.status === "failed" && (
                            <Badge variant="outline" className="text-destructive border-destructive text-[10px]">
                              <XCircle className="w-3 h-3 mr-1" />
                              FAILED
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs mb-3">
                        <div>
                          <span className="text-muted-foreground">Transaction: </span>
                          <span className="text-foreground font-mono">{proof.transactionId}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Generated: </span>
                          <span className="text-foreground">
                            {new Date(proof.generatedAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {proof.status === "verified" && proof.verificationTime && (
                        <div className="flex items-center gap-4 text-xs mb-3">
                          <div>
                            <span className="text-muted-foreground">Verified: </span>
                            <span className="text-foreground">
                              {new Date(proof.verifiedAt!).toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Time: </span>
                            <span className="text-primary terminal-glow">
                              {proof.verificationTime}ms
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="p-2 bg-background rounded border border-border">
                        <div className="text-xs text-muted-foreground mb-1">Proof Hash:</div>
                        <div className="font-mono text-xs text-foreground break-all">
                          {proof.proofHash}
                        </div>
                      </div>

                      <div className="mt-2 p-2 bg-background rounded border border-border">
                        <div className="text-xs text-muted-foreground mb-1">
                          Public Inputs ({proof.publicInputs.length}):
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {proof.publicInputs.map((input, idx) => (
                            <span
                              key={idx}
                              className="font-mono text-xs text-muted-foreground bg-muted px-2 py-1 rounded"
                            >
                              {input}
                            </span>
                          ))}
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
          <TerminalCard title="PROOF_TYPES" testId="card-proof-types">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Zap className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <div className="text-sm text-foreground">Groth16</div>
                  <div className="text-xs text-muted-foreground">
                    Fastest verification, trusted setup
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Lock className="w-5 h-5 text-blue-400" />
                <div className="flex-1">
                  <div className="text-sm text-foreground">PLONK</div>
                  <div className="text-xs text-muted-foreground">
                    Universal setup, flexible circuits
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Eye className="w-5 h-5 text-purple-400" />
                <div className="flex-1">
                  <div className="text-sm text-foreground">STARK</div>
                  <div className="text-xs text-muted-foreground">
                    No trusted setup, quantum resistant
                  </div>
                </div>
              </div>
            </div>
          </TerminalCard>

          <TerminalCard title="VERIFICATION_STATS" testId="card-verification-stats">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Success Rate</span>
                </div>
                <span className="text-primary terminal-glow">
                  {((stats.verified / (stats.totalProofs || 1)) * 100).toFixed(1)}%
                </span>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Avg Time</span>
                </div>
                <span className="text-foreground">{stats.avgVerificationTime.toFixed(0)}ms</span>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Privacy Level</span>
                </div>
                <span className="text-primary terminal-glow">MAXIMUM</span>
              </div>
            </div>
          </TerminalCard>

          <TerminalCard title="HOW_IT_WORKS" testId="card-how-it-works">
            <div className="space-y-3 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <span className="text-primary">1.</span>
                <span>Transaction data is processed through ZK circuit</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">2.</span>
                <span>Proof generated without revealing private inputs</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">3.</span>
                <span>Verifier confirms validity using public inputs only</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-primary">4.</span>
                <span>Transaction settles with cryptographic privacy</span>
              </div>
            </div>
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
