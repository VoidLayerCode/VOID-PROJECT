import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TerminalCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  titlePrefix?: string;
  testId?: string;
}

export function TerminalCard({ title, children, className = "", titlePrefix = ">", testId }: TerminalCardProps) {
  return (
    <Card className={`terminal-panel relative ${className}`} data-testid={testId}>
      <div className="absolute top-0 left-2 text-primary/40 text-xs">{"╔"}</div>
      <div className="absolute top-0 right-2 text-primary/40 text-xs">{"╗"}</div>
      <div className="absolute bottom-0 left-2 text-primary/40 text-xs">{"╚"}</div>
      <div className="absolute bottom-0 right-2 text-primary/40 text-xs">{"╝"}</div>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
          <span className="text-primary">{titlePrefix}</span>
          <span className="terminal-glow">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

interface MetricCardProps {
  label: string;
  value: string | number;
  prefix?: string;
  change?: string;
  testId?: string;
}

export function MetricCard({ label, value, prefix = "", change, testId }: MetricCardProps) {
  return (
    <Card className="terminal-panel" data-testid={testId}>
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
          {label}
        </div>
        <div className="text-2xl font-bold text-foreground terminal-glow">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}
        </div>
        {change && (
          <div className="text-xs text-primary mt-1">
            {change}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
