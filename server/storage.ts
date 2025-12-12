import { 
  type User, 
  type InsertUser, 
  type DashboardStats, 
  type FaucetRequest, 
  type FaucetResponse,
  type Transaction,
  type TransactionAnalytics,
  type Route,
  type RelayNode,
  type NetworkHealth,
  type ZKProof
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getDashboardStats(): Promise<DashboardStats>;
  getTransactions(filter?: { type?: string; status?: string; chain?: string }): Promise<Transaction[]>;
  getTransactionAnalytics(): Promise<TransactionAnalytics>;
  getRoutes(): Promise<Route[]>;
  getRelayNodes(): Promise<RelayNode[]>;
  updateRelayNode(id: string, updates: Partial<RelayNode>): Promise<RelayNode | undefined>;
  getNetworkHealth(): Promise<NetworkHealth>;
  processFaucetRequest(request: FaucetRequest): Promise<FaucetResponse>;
  getFaucetHistory(): Promise<FaucetResponse[]>;
  getZKProofs(): Promise<ZKProof[]>;
  getZKProofById(id: string): Promise<ZKProof | undefined>;
}

const generateTransactions = (): Transaction[] => {
  const types: Transaction["type"][] = ["shadow_transfer", "cross_chain", "private_swap", "void_route", "zk_settlement"];
  const otherChains = ["Ethereum", "Arbitrum", "Polygon", "BSC", "Avalanche", "Optimism"];
  const assets = ["SOL", "USDC", "USDT", "RAY", "JUP", "BONK"];
  const statuses: Transaction["status"][] = ["success", "success", "success", "pending", "failed"];
  
  const transactions: Transaction[] = [];
  const now = Date.now();
  
  for (let i = 0; i < 50; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const isSolanaOrigin = Math.random() > 0.3;
    const fromChain = isSolanaOrigin ? "Solana" : otherChains[Math.floor(Math.random() * otherChains.length)];
    let toChain = isSolanaOrigin 
      ? otherChains[Math.floor(Math.random() * otherChains.length)]
      : "Solana";
    
    transactions.push({
      id: `tx-${String(i + 1).padStart(3, "0")}`,
      hash: `${randomUUID().replace(/-/g, "").slice(0, 8)}...${randomUUID().replace(/-/g, "").slice(-4)}`,
      type,
      amount: (Math.random() * 100).toFixed(4),
      asset: assets[Math.floor(Math.random() * assets.length)],
      fromChain,
      toChain: type !== "shadow_transfer" ? toChain : undefined,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      privacyScore: 85 + Math.random() * 15,
      relayHops: Math.floor(Math.random() * 5) + 2,
      timestamp: new Date(now - i * 300000 - Math.random() * 300000).toISOString(),
      zkProofId: type === "zk_settlement" ? `zk-${String(i + 1).padStart(3, "0")}` : undefined,
    });
  }
  
  return transactions;
};

const generateZKProofs = (): ZKProof[] => {
  const proofTypes: ZKProof["proofType"][] = ["groth16", "plonk", "stark"];
  const proofs: ZKProof[] = [];
  
  for (let i = 0; i < 10; i++) {
    const generatedAt = new Date(Date.now() - i * 600000);
    const isVerified = Math.random() > 0.2;
    
    proofs.push({
      id: `zk-${String(i + 1).padStart(3, "0")}`,
      transactionId: `tx-${String(i * 5 + 1).padStart(3, "0")}`,
      proofType: proofTypes[Math.floor(Math.random() * proofTypes.length)],
      status: isVerified ? "verified" : Math.random() > 0.5 ? "generating" : "failed",
      generatedAt: generatedAt.toISOString(),
      verifiedAt: isVerified ? new Date(generatedAt.getTime() + Math.random() * 5000).toISOString() : undefined,
      verificationTime: isVerified ? Math.floor(Math.random() * 500) + 100 : undefined,
      proofHash: `0x${randomUUID().replace(/-/g, "")}`,
      publicInputs: [
        `0x${randomUUID().replace(/-/g, "").slice(0, 16)}`,
        `0x${randomUUID().replace(/-/g, "").slice(0, 16)}`,
      ],
    });
  }
  
  return proofs;
};

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private faucetHistory: FaucetResponse[];
  private transactions: Transaction[];
  private zkProofs: ZKProof[];
  private stats: DashboardStats;
  private relayNodes: RelayNode[];

  constructor() {
    this.users = new Map();
    this.faucetHistory = [];
    this.transactions = generateTransactions();
    this.zkProofs = generateZKProofs();
    this.stats = {
      totalVolume: 12847523,
      activeRoutes: 847,
      relayNodes: 2341,
      privacyScore: 98.7,
    };
    this.relayNodes = [
      { id: "n1", name: "void-relay-01", region: "US-East", status: "online", latency: 12, throughput: "1.2 GB/s", connections: 847, uptime: 99.98, lastPing: new Date().toISOString() },
      { id: "n2", name: "void-relay-02", region: "EU-West", status: "online", latency: 28, throughput: "980 MB/s", connections: 632, uptime: 99.95, lastPing: new Date().toISOString() },
      { id: "n3", name: "void-relay-03", region: "Asia-Pacific", status: "online", latency: 45, throughput: "750 MB/s", connections: 521, uptime: 99.87, lastPing: new Date().toISOString() },
      { id: "n4", name: "void-relay-04", region: "US-West", status: "syncing", latency: 18, throughput: "890 MB/s", connections: 428, uptime: 98.5, lastPing: new Date().toISOString() },
      { id: "n5", name: "void-relay-05", region: "EU-Central", status: "online", latency: 32, throughput: "1.1 GB/s", connections: 756, uptime: 99.92, lastPing: new Date().toISOString() },
      { id: "n6", name: "void-relay-06", region: "South America", status: "offline", latency: 0, throughput: "0 MB/s", connections: 0, uptime: 0, lastPing: new Date(Date.now() - 3600000).toISOString() },
    ];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getDashboardStats(): Promise<DashboardStats> {
    this.stats.totalVolume += Math.floor(Math.random() * 1000);
    this.stats.activeRoutes += Math.floor(Math.random() * 3) - 1;
    this.stats.relayNodes += Math.floor(Math.random() * 5) - 2;
    return { ...this.stats };
  }

  async getTransactions(filter?: { type?: string; status?: string; chain?: string }): Promise<Transaction[]> {
    let result = [...this.transactions];
    
    if (filter?.type) {
      result = result.filter(tx => tx.type === filter.type);
    }
    if (filter?.status) {
      result = result.filter(tx => tx.status === filter.status);
    }
    if (filter?.chain) {
      result = result.filter(tx => tx.fromChain === filter.chain || tx.toChain === filter.chain);
    }
    
    return result;
  }

  async getTransactionAnalytics(): Promise<TransactionAnalytics> {
    const transactions = this.transactions;
    const successful = transactions.filter(tx => tx.status === "success").length;
    
    const typeCount: Record<string, number> = {};
    const chainCount: Record<string, number> = {};
    
    transactions.forEach(tx => {
      typeCount[tx.type] = (typeCount[tx.type] || 0) + 1;
      chainCount[tx.fromChain] = (chainCount[tx.fromChain] || 0) + 1;
      if (tx.toChain) {
        chainCount[tx.toChain] = (chainCount[tx.toChain] || 0) + 1;
      }
    });

    const privacyScores = transactions.map(tx => tx.privacyScore);
    const distribution = [
      { range: "95-100%", count: privacyScores.filter(s => s >= 95).length },
      { range: "90-95%", count: privacyScores.filter(s => s >= 90 && s < 95).length },
      { range: "85-90%", count: privacyScores.filter(s => s >= 85 && s < 90).length },
      { range: "<85%", count: privacyScores.filter(s => s < 85).length },
    ];

    return {
      totalTransactions: transactions.length,
      successRate: (successful / transactions.length) * 100,
      averagePrivacyScore: privacyScores.reduce((a, b) => a + b, 0) / privacyScores.length,
      totalVolume: "$12.8M",
      transactionsByType: typeCount,
      transactionsByChain: chainCount,
      privacyScoreDistribution: distribution,
    };
  }

  async getRoutes(): Promise<Route[]> {
    return [
      { id: "route-001", from: "Solana", to: "Ethereum", hops: 3, status: "active" },
      { id: "route-002", from: "Solana", to: "Arbitrum", hops: 2, status: "active" },
      { id: "route-003", from: "Solana", to: "Polygon", hops: 4, status: "active" },
      { id: "route-004", from: "Ethereum", to: "Solana", hops: 3, status: "cooling" },
    ];
  }

  async getRelayNodes(): Promise<RelayNode[]> {
    return this.relayNodes.map(node => ({ ...node }));
  }

  async updateRelayNode(id: string, updates: Partial<RelayNode>): Promise<RelayNode | undefined> {
    const index = this.relayNodes.findIndex(n => n.id === id);
    if (index === -1) return undefined;
    
    this.relayNodes[index] = { ...this.relayNodes[index], ...updates };
    return this.relayNodes[index];
  }

  async getNetworkHealth(): Promise<NetworkHealth> {
    const nodes = this.relayNodes;
    const activeNodes = nodes.filter(n => n.status === "online" || n.status === "syncing");
    const avgLatency = activeNodes.reduce((sum, n) => sum + n.latency, 0) / activeNodes.length;
    
    return {
      overallLatency: Math.round(avgLatency),
      bandwidth: 98,
      activeNodes: activeNodes.length,
      totalNodes: nodes.length,
      regions: new Set(nodes.map(n => n.region)).size,
      lastUpdated: new Date().toISOString(),
    };
  }

  async processFaucetRequest(request: FaucetRequest): Promise<FaucetResponse> {
    const response: FaucetResponse = {
      id: randomUUID(),
      address: request.address.slice(0, 4) + "..." + request.address.slice(-4),
      amount: request.amount,
      status: "success",
      timestamp: new Date().toISOString(),
      txHash: `${randomUUID().slice(0, 4)}...${randomUUID().slice(-4)}`,
    };
    this.faucetHistory.unshift(response);
    return response;
  }

  async getFaucetHistory(): Promise<FaucetResponse[]> {
    return this.faucetHistory.slice(0, 10);
  }

  async getZKProofs(): Promise<ZKProof[]> {
    return this.zkProofs;
  }

  async getZKProofById(id: string): Promise<ZKProof | undefined> {
    return this.zkProofs.find(p => p.id === id);
  }
}

export const storage = new MemStorage();
