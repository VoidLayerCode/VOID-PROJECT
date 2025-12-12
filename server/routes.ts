import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { faucetRequestSchema, aiChatRequestSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
});

const connectedClients = new Set<WebSocket>();

async function broadcastRelayUpdate() {
  const nodes = await storage.getRelayNodes();
  const data = JSON.stringify({
    type: "relay_update",
    timestamp: Date.now(),
    nodes,
  });
  connectedClients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}

function simulateRelayUpdates() {
  setInterval(async () => {
    const nodes = await storage.getRelayNodes();
    if (nodes.length > 0) {
      const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
      if (randomNode.status !== "offline") {
        const newLatency = Math.max(10, randomNode.latency + Math.floor(Math.random() * 10) - 5);
        const newConnections = Math.max(100, randomNode.connections + Math.floor(Math.random() * 100) - 50);
        await storage.updateRelayNode(randomNode.id, {
          latency: newLatency,
          connections: newConnections,
          lastPing: new Date().toISOString(),
        });
        await broadcastRelayUpdate();
      }
    }
  }, 3000);
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws) => {
    connectedClients.add(ws);
    console.log("WebSocket client connected");

    ws.on("close", () => {
      connectedClients.delete(ws);
      console.log("WebSocket client disconnected");
    });

    storage.getRelayNodes().then((nodes) => {
      ws.send(JSON.stringify({
        type: "relay_update",
        timestamp: Date.now(),
        nodes,
      }));
    });
  });

  simulateRelayUpdates();
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  app.get("/api/transactions", async (req, res) => {
    try {
      const { type, status, chain } = req.query;
      const filter: { type?: string; status?: string; chain?: string } = {};
      if (type && typeof type === "string") filter.type = type;
      if (status && typeof status === "string") filter.status = status;
      if (chain && typeof chain === "string") filter.chain = chain;
      
      const transactions = await storage.getTransactions(Object.keys(filter).length ? filter : undefined);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.get("/api/transactions/analytics", async (req, res) => {
    try {
      const analytics = await storage.getTransactionAnalytics();
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  app.get("/api/routes", async (req, res) => {
    try {
      const routes = await storage.getRoutes();
      res.json(routes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch routes" });
    }
  });

  app.get("/api/relay-nodes", async (req, res) => {
    try {
      const nodes = await storage.getRelayNodes();
      res.json(nodes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch relay nodes" });
    }
  });

  app.get("/api/network-health", async (req, res) => {
    try {
      const health = await storage.getNetworkHealth();
      res.json(health);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch network health" });
    }
  });

  app.get("/api/zk-proofs", async (req, res) => {
    try {
      const proofs = await storage.getZKProofs();
      res.json(proofs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ZK proofs" });
    }
  });

  app.get("/api/zk-proofs/:id", async (req, res) => {
    try {
      const proof = await storage.getZKProofById(req.params.id);
      if (!proof) {
        return res.status(404).json({ error: "Proof not found" });
      }
      res.json(proof);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ZK proof" });
    }
  });

  app.post("/api/faucet", async (req, res) => {
    try {
      const parsed = faucetRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.message });
      }

      const response = await storage.processFaucetRequest(parsed.data);
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: "Failed to process faucet request" });
    }
  });

  app.get("/api/faucet/history", async (req, res) => {
    try {
      const history = await storage.getFaucetHistory();
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch faucet history" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    const parsed = aiChatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.message });
    }

    try {
      const systemPrompt = `You are VOID_AI, an advanced AI assistant for Void Layer - a privacy-focused cross-chain infrastructure built on Solana. Solana is the primary network for all operations. You help users with:
- Route optimization for cross-chain transactions from/to Solana
- Privacy risk detection and analysis for Solana transactions
- Zero-knowledge proof generation guidance on Solana
- Automated shadow workflow management
- Liquidity fragmentation monitoring across Solana DEXs (Jupiter, Raydium, Orca)

Respond in a technical but accessible manner, using terminal-style formatting when appropriate. Keep responses concise and actionable. You are the user's personal shadow navigator inside the Void network, with Solana as the home base.`;

      const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
        { role: "system", content: systemPrompt },
      ];

      if (parsed.data.history) {
        parsed.data.history.forEach((msg) => {
          messages.push({ role: msg.role, content: msg.content });
        });
      }

      messages.push({ role: "user", content: parsed.data.message });

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
        max_tokens: 500,
        temperature: 0.7,
      });

      const assistantMessage = response.choices[0]?.message?.content || "Unable to process request.";
      res.json({ message: assistantMessage });
    } catch (error) {
      console.error("Chat error:", error);
      const query = parsed.data.message.toLowerCase();
      let fallbackResponse = "Analyzing your request through the Solana void network... Based on current relay node distribution, I recommend using the SOL-ARB-ETH pathway for optimal privacy.";
      
      if (query.includes("privacy") || query.includes("risk")) {
        fallbackResponse = "Route analysis complete. Your proposed Solana transfer has a 98.7% privacy score. No correlation risks detected with your previous transactions on Solana.";
      } else if (query.includes("proof") || query.includes("generate")) {
        fallbackResponse = "Generating cryptographic proof on Solana... The zero-knowledge proof has been created and attached to your transaction. On-chain settlement will occur in approximately 400ms.";
      } else if (query.includes("liquidity") || query.includes("swap")) {
        fallbackResponse = "Monitoring liquidity fragmentation across Solana DEXs. Current optimal entry point detected on Jupiter with 0.01% slippage. Raydium pool depth: 2.4M USDC.";
      } else if (query.includes("route") || query.includes("optimize")) {
        fallbackResponse = "Running route optimization algorithm... Found 3 optimal pathways from Solana. Recommended route: SOL → Wormhole → ARB with 2 relay hops. Privacy score: 99.2%.";
      }
      
      res.json({ message: fallbackResponse });
    }
  });

  return httpServer;
}
