import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const dashboardStatsSchema = z.object({
  totalVolume: z.number(),
  activeRoutes: z.number(),
  relayNodes: z.number(),
  privacyScore: z.number(),
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;

export const faucetRequestSchema = z.object({
  address: z.string().min(32, "Invalid wallet address"),
  amount: z.number().min(1).max(5),
});

export type FaucetRequest = z.infer<typeof faucetRequestSchema>;

export const faucetResponseSchema = z.object({
  id: z.string(),
  address: z.string(),
  amount: z.number(),
  status: z.enum(["success", "pending", "failed"]),
  timestamp: z.string(),
  txHash: z.string().optional(),
});

export type FaucetResponse = z.infer<typeof faucetResponseSchema>;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const aiChatRequestSchema = z.object({
  message: z.string().min(1),
  history: z.array(chatMessageSchema).optional(),
});

export type AIChatRequest = z.infer<typeof aiChatRequestSchema>;

export const transactionSchema = z.object({
  id: z.string(),
  hash: z.string(),
  type: z.enum(["shadow_transfer", "cross_chain", "private_swap", "void_route", "zk_settlement"]),
  amount: z.string(),
  asset: z.string(),
  fromChain: z.string(),
  toChain: z.string().optional(),
  status: z.enum(["success", "pending", "failed"]),
  privacyScore: z.number(),
  relayHops: z.number(),
  timestamp: z.string(),
  zkProofId: z.string().optional(),
});

export type Transaction = z.infer<typeof transactionSchema>;

export const transactionAnalyticsSchema = z.object({
  totalTransactions: z.number(),
  successRate: z.number(),
  averagePrivacyScore: z.number(),
  totalVolume: z.string(),
  transactionsByType: z.record(z.string(), z.number()),
  transactionsByChain: z.record(z.string(), z.number()),
  privacyScoreDistribution: z.array(z.object({
    range: z.string(),
    count: z.number(),
  })),
});

export type TransactionAnalytics = z.infer<typeof transactionAnalyticsSchema>;

export const routeSchema = z.object({
  id: z.string(),
  from: z.string(),
  to: z.string(),
  hops: z.number(),
  status: z.enum(["active", "cooling"]),
});

export type Route = z.infer<typeof routeSchema>;

export const relayNodeSchema = z.object({
  id: z.string(),
  name: z.string(),
  region: z.string(),
  status: z.enum(["online", "syncing", "offline"]),
  latency: z.number(),
  throughput: z.string(),
  connections: z.number(),
  uptime: z.number().optional(),
  lastPing: z.string().optional(),
});

export type RelayNode = z.infer<typeof relayNodeSchema>;

export const networkHealthSchema = z.object({
  overallLatency: z.number(),
  bandwidth: z.number(),
  activeNodes: z.number(),
  totalNodes: z.number(),
  regions: z.number(),
  lastUpdated: z.string(),
});

export type NetworkHealth = z.infer<typeof networkHealthSchema>;

export const zkProofSchema = z.object({
  id: z.string(),
  transactionId: z.string(),
  proofType: z.enum(["groth16", "plonk", "stark"]),
  status: z.enum(["generating", "verified", "failed"]),
  generatedAt: z.string(),
  verifiedAt: z.string().optional(),
  verificationTime: z.number().optional(),
  proofHash: z.string(),
  publicInputs: z.array(z.string()),
});

export type ZKProof = z.infer<typeof zkProofSchema>;
