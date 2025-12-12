import { useLocation, Link } from "wouter";
import {
  LayoutDashboard,
  ArrowRightLeft,
  Route,
  Bot,
  Droplets,
  Repeat,
  Radio,
  Settings,
  ChevronRight,
  History,
  Shield,
  FileCode,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import logoPath from "@assets/Desain_tanpa_judul_(14)_1765456982343.png";

const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Shadow Transfer", url: "/transfer", icon: ArrowRightLeft },
  { title: "Void Routing", url: "/routing", icon: Route },
  { title: "AI Assistant", url: "/assistant", icon: Bot },
  { title: "Solana Faucet", url: "/faucet", icon: Droplets },
  { title: "Private Swap", url: "/swap", icon: Repeat },
  { title: "Relay Mesh", url: "/relay", icon: Radio },
  { title: "Transaction History", url: "/history", icon: History },
  { title: "ZK Proofs", url: "/proofs", icon: Shield },
  { title: "Developer Docs", url: "/docs", icon: FileCode },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-border">
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
          <div className="relative">
            <img
              src={logoPath}
              alt="Void Layer"
              className="w-10 h-10 drop-shadow-[0_0_10px_rgba(0,255,65,0.4)]"
              data-testid="img-logo"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-foreground terminal-glow" data-testid="text-brand-name">
              VOID LAYER
            </span>
            <span className="text-xs text-muted-foreground" data-testid="text-brand-tagline">
              Shadow Infrastructure
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className={`group transition-all duration-150 ${
                        isActive
                          ? "bg-sidebar-accent text-primary terminal-glow"
                          : "text-sidebar-foreground"
                      }`}
                      data-testid={`nav-item-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <Link href={item.url}>
                        <ChevronRight
                          className={`w-3 h-3 transition-opacity ${
                            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                          }`}
                        />
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild data-testid="nav-item-settings">
              <Link href="/settings">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" data-testid="status-online" />
            <span data-testid="text-status">CONNECTED</span>
          </div>
          <div className="mt-1 text-xs text-muted-foreground font-mono truncate" data-testid="text-wallet">
            0x7a3...f9c2
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
