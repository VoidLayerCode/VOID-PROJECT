import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { TerminalHeader } from "@/components/terminal-header";
import { SolanaWalletProvider } from "@/components/wallet-provider";
import Dashboard from "@/pages/dashboard";
import ShadowTransfer from "@/pages/shadow-transfer";
import VoidRouting from "@/pages/void-routing";
import AIAssistant from "@/pages/ai-assistant";
import SolanaFaucet from "@/pages/solana-faucet";
import PrivateSwap from "@/pages/private-swap";
import RelayMesh from "@/pages/relay-mesh";
import TransactionHistory from "@/pages/transaction-history";
import ZKProofs from "@/pages/zk-proofs";
import DeveloperDocs from "@/pages/developer-docs";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/transfer" component={ShadowTransfer} />
      <Route path="/routing" component={VoidRouting} />
      <Route path="/assistant" component={AIAssistant} />
      <Route path="/faucet" component={SolanaFaucet} />
      <Route path="/swap" component={PrivateSwap} />
      <Route path="/relay" component={RelayMesh} />
      <Route path="/history" component={TransactionHistory} />
      <Route path="/proofs" component={ZKProofs} />
      <Route path="/docs" component={DeveloperDocs} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <SolanaWalletProvider>
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full scanlines">
              <AppSidebar />
              <div className="flex flex-col flex-1 min-w-0">
                <TerminalHeader />
                <main className="flex-1 overflow-auto bg-background">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </SolanaWalletProvider>
    </QueryClientProvider>
  );
}

export default App;
