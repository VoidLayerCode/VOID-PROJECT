import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
      <div className="space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-destructive">
          <AlertTriangle className="w-10 h-10 text-destructive" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground terminal-glow" data-testid="text-error-code">
            ERROR 404
          </h1>
          <p className="text-muted-foreground" data-testid="text-error-message">
            Route not found in void network
          </p>
        </div>

        <div className="font-mono text-sm text-muted-foreground border border-border rounded-md p-4 max-w-md">
          <pre className="text-primary">
{`╔════════════════════════════════╗
║  VOID_LAYER::ERROR             ║
║  ────────────────────────────  ║
║  STATUS: PATH_NOT_FOUND        ║
║  CODE: 0x404                   ║
║  MSG: Requested route does     ║
║       not exist in the mesh    ║
╚════════════════════════════════╝`}
          </pre>
        </div>

        <Link href="/">
          <Button data-testid="button-home">
            <Home className="w-4 h-4 mr-2" />
            Return to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
