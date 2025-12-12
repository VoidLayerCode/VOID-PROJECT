import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { TerminalCard, MetricCard } from "@/components/terminal-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Radio, Wifi, Globe, Activity, Server, Zap } from "lucide-react";
import type { RelayNode, NetworkHealth } from "@shared/schema";

interface RelayActivity {
  id: string;
  message: string;
  type: "join" | "sync" | "disconnect" | "optimize";
  timestamp: Date;
}

export default function RelayMesh() {
  const [nodes, setNodes] = useState<RelayNode[]>([]);
  const [activities, setActivities] = useState<RelayActivity[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const prevNodesRef = useRef<Map<string, RelayNode>>(new Map());

  const { data: initialNodes, isLoading: nodesLoading } = useQuery<RelayNode[]>({
    queryKey: ["/api/relay-nodes"],
  });

  const { data: networkHealth } = useQuery<NetworkHealth>({
    queryKey: ["/api/network-health"],
    refetchInterval: 10000,
  });

  useEffect(() => {
    if (initialNodes && nodes.length === 0) {
      setNodes(initialNodes);
      initialNodes.forEach(node => prevNodesRef.current.set(node.id, { ...node }));
    }
  }, [initialNodes]);

  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    function connect() {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        console.log("WebSocket connected");
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === "relay_update" && Array.isArray(data.nodes) && data.nodes.length > 0) {
            setNodes(data.nodes);

            data.nodes.forEach((node: RelayNode) => {
              const prev = prevNodesRef.current.get(node.id);
              if (prev) {
                const latencyDiff = Math.abs(node.latency - prev.latency);
                if (latencyDiff > 3) {
                  addActivity({
                    id: `${node.id}-${Date.now()}`,
                    message: `${node.name} latency ${node.latency > prev.latency ? "increased" : "decreased"} to ${node.latency}ms`,
                    type: node.latency > prev.latency ? "sync" : "optimize",
                    timestamp: new Date(),
                  });
                }
              }
              prevNodesRef.current.set(node.id, { ...node });
            });
          }
        } catch (err) {
          console.error("WebSocket parse error:", err);
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        console.log("WebSocket disconnected, reconnecting...");
        setTimeout(connect, 3000);
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
        ws.close();
      };
    }

    connect();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const addActivity = (activity: RelayActivity) => {
    setActivities(prev => [activity, ...prev].slice(0, 10));
  };

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m ago`;
  };

  const stats = {
    totalNodes: nodes.length || 2341,
    activeConnections: nodes.reduce((sum, n) => sum + n.connections, 0) || 18472,
    avgLatency: nodes.length > 0 
      ? Math.round(nodes.reduce((sum, n) => sum + n.latency, 0) / nodes.length)
      : 24,
    uptime: "99.97%",
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          RELAY_MESH
        </h1>
        <span className="text-muted-foreground text-sm">// Distributed shadow network</span>
        <div className="ml-auto flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-primary animate-pulse" : "bg-destructive"}`} />
          <span className="text-xs text-muted-foreground">
            {isConnected ? "LIVE" : "RECONNECTING..."}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Relay Nodes"
          value={stats.totalNodes}
          change="Active in mesh"
          testId="metric-nodes"
        />
        <MetricCard
          label="Active Connections"
          value={stats.activeConnections.toLocaleString()}
          change="Real-time count"
          testId="metric-connections"
        />
        <MetricCard
          label="Avg Latency"
          value={`${stats.avgLatency}ms`}
          change="Network average"
          testId="metric-latency"
        />
        <MetricCard
          label="Network Uptime"
          value={stats.uptime}
          change="Last 30 days"
          testId="metric-uptime"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TerminalCard title="RELAY_NODES" testId="card-nodes">
            {nodesLoading && nodes.length === 0 ? (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-12 w-full bg-muted" />
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                <div className="grid grid-cols-6 gap-2 text-xs text-muted-foreground pb-2 border-b border-border">
                  <span>NODE</span>
                  <span>REGION</span>
                  <span>STATUS</span>
                  <span>LATENCY</span>
                  <span>THROUGHPUT</span>
                  <span>CONNECTIONS</span>
                </div>
                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className="grid grid-cols-6 gap-2 py-3 text-xs hover-elevate rounded-sm items-center transition-all duration-300"
                    data-testid={`row-node-${node.id}`}
                  >
                    <span className="font-mono text-foreground flex items-center gap-2">
                      <Server className="w-3 h-3 text-primary" />
                      {node.name}
                    </span>
                    <span className="text-muted-foreground">{node.region}</span>
                    <span>
                      {node.status === "online" && (
                        <Badge variant="outline" className="text-primary border-primary text-[10px] px-1.5">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-1 animate-pulse" />
                          ONLINE
                        </Badge>
                      )}
                      {node.status === "syncing" && (
                        <Badge variant="outline" className="text-yellow-500 border-yellow-500 text-[10px] px-1.5">
                          SYNCING
                        </Badge>
                      )}
                      {node.status === "offline" && (
                        <Badge variant="outline" className="text-destructive border-destructive text-[10px] px-1.5">
                          OFFLINE
                        </Badge>
                      )}
                    </span>
                    <span className={`transition-colors duration-300 ${node.latency < 30 ? "text-primary terminal-glow" : node.latency < 50 ? "text-yellow-500" : "text-muted-foreground"}`}>
                      {node.latency}ms
                    </span>
                    <span className="text-foreground">{node.throughput}</span>
                    <span className="text-foreground">{node.connections.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
          </TerminalCard>
        </div>

        <div className="space-y-6">
          <TerminalCard title="NETWORK_HEALTH" testId="card-health">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Wifi className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">Bandwidth</div>
                  <div className="text-sm text-foreground">{networkHealth?.bandwidth || "Optimal"}</div>
                </div>
                <span className="text-primary text-sm terminal-glow">{networkHealth?.bandwidth || 98}%</span>
              </div>

              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Activity className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">Latency</div>
                  <div className="text-sm text-foreground">{stats.avgLatency < 30 ? "Low" : stats.avgLatency < 50 ? "Medium" : "High"}</div>
                </div>
                <span className="text-primary text-sm terminal-glow">{stats.avgLatency}ms</span>
              </div>

              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Globe className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">Coverage</div>
                  <div className="text-sm text-foreground">Global</div>
                </div>
                <span className="text-primary text-sm terminal-glow">{networkHealth?.regions || 42} regions</span>
              </div>

              <div className="flex items-center gap-3 p-3 border border-border rounded-md">
                <Zap className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground">Status</div>
                  <div className="text-sm text-foreground">{isConnected ? "Connected" : "Reconnecting"}</div>
                </div>
                <span className={`text-sm ${isConnected ? "text-primary terminal-glow" : "text-yellow-500"}`}>
                  {isConnected ? "LIVE" : "..."}
                </span>
              </div>
            </div>
          </TerminalCard>

          <TerminalCard title="REAL_TIME_ACTIVITY" testId="card-activity">
            <div className="space-y-3 text-xs">
              {activities.length === 0 ? (
                <div className="text-muted-foreground text-center py-4">
                  Waiting for network activity...
                </div>
              ) : (
                activities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-2 text-muted-foreground">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      activity.type === "join" ? "bg-primary" :
                      activity.type === "sync" ? "bg-yellow-500" :
                      activity.type === "disconnect" ? "bg-destructive" :
                      "bg-blue-400"
                    }`} />
                    <span className="flex-1 truncate">{activity.message}</span>
                    <span className="ml-auto whitespace-nowrap">{formatTimeAgo(activity.timestamp)}</span>
                  </div>
                ))
              )}
            </div>
          </TerminalCard>
        </div>
      </div>
    </div>
  );
}
