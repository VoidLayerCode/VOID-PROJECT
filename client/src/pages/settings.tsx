import { useState } from "react";
import { TerminalCard } from "@/components/terminal-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Shield, Bell, Globe, Key, Save, RefreshCw } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    maxPrivacy: true,
    autoRouting: true,
    notifications: false,
    soundEffects: false,
    defaultSlippage: "0.5",
    preferredRelay: "auto",
    gasPreference: "medium",
  });

  const handleSave = () => {
    console.log("Settings saved:", settings);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-primary text-lg">{">"}</span>
        <h1 className="text-xl font-bold terminal-glow" data-testid="text-page-title">
          SETTINGS
        </h1>
        <span className="text-muted-foreground text-sm">// System configuration</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TerminalCard title="PRIVACY_SETTINGS" testId="card-privacy-settings">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-primary" />
                <div>
                  <Label className="text-sm text-foreground">Maximum Privacy Mode</Label>
                  <p className="text-xs text-muted-foreground">Use highest privacy settings for all transactions</p>
                </div>
              </div>
              <Switch
                checked={settings.maxPrivacy}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, maxPrivacy: checked }))}
                data-testid="switch-max-privacy"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-primary" />
                <div>
                  <Label className="text-sm text-foreground">Auto Route Optimization</Label>
                  <p className="text-xs text-muted-foreground">Automatically select optimal privacy routes</p>
                </div>
              </div>
              <Switch
                checked={settings.autoRouting}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoRouting: checked }))}
                data-testid="switch-auto-routing"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground uppercase">
                {">"} Preferred Relay Region
              </Label>
              <Select
                value={settings.preferredRelay}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, preferredRelay: value }))}
              >
                <SelectTrigger className="terminal-input" data-testid="select-relay">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto (Lowest Latency)</SelectItem>
                  <SelectItem value="us-east">US East</SelectItem>
                  <SelectItem value="eu-west">EU West</SelectItem>
                  <SelectItem value="asia">Asia Pacific</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TerminalCard>

        <TerminalCard title="TRANSACTION_SETTINGS" testId="card-tx-settings">
          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground uppercase">
                {">"} Default Slippage Tolerance
              </Label>
              <Select
                value={settings.defaultSlippage}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, defaultSlippage: value }))}
              >
                <SelectTrigger className="terminal-input" data-testid="select-slippage">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.1">0.1%</SelectItem>
                  <SelectItem value="0.5">0.5%</SelectItem>
                  <SelectItem value="1.0">1.0%</SelectItem>
                  <SelectItem value="2.0">2.0%</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground uppercase">
                {">"} Gas Preference
              </Label>
              <Select
                value={settings.gasPreference}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, gasPreference: value }))}
              >
                <SelectTrigger className="terminal-input" data-testid="select-gas">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (Slower)</SelectItem>
                  <SelectItem value="medium">Medium (Standard)</SelectItem>
                  <SelectItem value="high">High (Faster)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TerminalCard>

        <TerminalCard title="NOTIFICATIONS" testId="card-notifications">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-primary" />
                <div>
                  <Label className="text-sm text-foreground">Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Get notified about transaction status</p>
                </div>
              </div>
              <Switch
                checked={settings.notifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, notifications: checked }))}
                data-testid="switch-notifications"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-primary" />
                <div>
                  <Label className="text-sm text-foreground">Sound Effects</Label>
                  <p className="text-xs text-muted-foreground">Terminal beep sounds on actions</p>
                </div>
              </div>
              <Switch
                checked={settings.soundEffects}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, soundEffects: checked }))}
                data-testid="switch-sounds"
              />
            </div>
          </div>
        </TerminalCard>

        <TerminalCard title="WALLET_CONNECTION" testId="card-wallet">
          <div className="space-y-6">
            <div className="flex items-center gap-3 p-3 border border-border rounded-md">
              <Key className="w-4 h-4 text-primary" />
              <div className="flex-1">
                <div className="text-sm text-foreground">Connected Wallet</div>
                <div className="text-xs text-muted-foreground font-mono">0x7a3f...9c2e</div>
              </div>
              <Button variant="outline" size="sm" data-testid="button-disconnect">
                Disconnect
              </Button>
            </div>

            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground uppercase">
                {">"} RPC Endpoint
              </Label>
              <Input
                placeholder="https://..."
                defaultValue="https://void-rpc.layer.network"
                className="terminal-input font-mono text-xs"
                data-testid="input-rpc"
              />
            </div>
          </div>
        </TerminalCard>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline" data-testid="button-reset">
          Reset to Defaults
        </Button>
        <Button onClick={handleSave} data-testid="button-save">
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
