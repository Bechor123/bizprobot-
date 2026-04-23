import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Copy, AlertCircle, Link as LinkIcon, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type RetellStatus = { configured: boolean };

export default function SettingsPage() {
  const { toast } = useToast();
  const { data: retell } = useQuery<RetellStatus>({
    queryKey: ["/api/retell/status"],
  });

  const [apiKey, setApiKey] = useState("");
  const [agencyName, setAgencyName] = useState("Your Agency");
  const [agencyEmail, setAgencyEmail] = useState("");

  const webhookUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/calls/webhook`
      : "https://yourapp.com/api/calls/webhook";

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({ title: `${label} copied` });
    });
  };

  return (
    <AppShell>
      <PageHeader
        title="Settings"
        subtitle="Manage your Retell connection, webhook, and agency profile."
      />

      <div className="space-y-6 max-w-3xl">
        <Card className="p-6 border-card-border">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h2 className="text-sm font-semibold flex items-center gap-2">
                <LinkIcon className="h-4 w-4 text-primary" /> Retell AI Connection
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Connect your Retell account to provision real voice agents.
              </p>
            </div>
            {retell?.configured ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-medium border border-emerald-500/20">
                <Check className="h-3 w-3" /> Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-medium border border-amber-500/20">
                <AlertCircle className="h-3 w-3" /> Not configured
              </span>
            )}
          </div>

          <div>
            <Label htmlFor="api-key">Retell API Key</Label>
            <div className="flex gap-2 mt-1.5">
              <Input
                id="api-key"
                data-testid="input-retell-key"
                type="password"
                placeholder={retell?.configured ? "••••••••••••••••" : "retell_key_..."}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
              <Button
                variant="outline"
                onClick={() => toast({ title: "Set RETELL_API_KEY in your environment", description: "For security, update the server env var — not stored via UI in this demo." })}
                data-testid="button-save-key"
              >
                Save
              </Button>
            </div>
            <p className="text-[11px] text-muted-foreground mt-2">
              For production, set <code className="font-mono">RETELL_API_KEY</code> as an environment variable on the server.
            </p>
          </div>
        </Card>

        <Card className="p-6 border-card-border">
          <h2 className="text-sm font-semibold">Webhook URL</h2>
          <p className="text-xs text-muted-foreground mt-1 mb-4">
            Point Retell's call-end webhook to this URL. Each POST is logged against the client ID you send in the payload.
          </p>
          <div className="flex gap-2">
            <Input
              readOnly
              value={webhookUrl}
              className="font-mono text-xs"
              data-testid="input-webhook-url"
            />
            <Button variant="outline" onClick={() => copy(webhookUrl, "Webhook URL")} data-testid="button-copy-webhook">
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <details className="mt-4 text-xs text-muted-foreground">
            <summary className="cursor-pointer hover:text-foreground">Expected payload</summary>
            <pre className="mt-2 p-3 rounded-md bg-muted text-[11px] font-mono overflow-x-auto">{`{
  "clientId": 1,
  "callerNumber": "+15125551234",
  "duration": 142,
  "summary": "Caller requested a roofing quote...",
  "intent": "quote_request",
  "resolved": 1,
  "timestamp": 1710000000
}`}</pre>
          </details>
        </Card>

        <Card className="p-6 border-card-border">
          <h2 className="text-sm font-semibold flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" /> Agency Profile
          </h2>
          <p className="text-xs text-muted-foreground mt-1 mb-4">
            Your agency identity — shown on invoices and client communications.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="agency-name">Agency Name</Label>
              <Input
                id="agency-name"
                data-testid="input-agency-name"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="agency-email">Contact Email</Label>
              <Input
                id="agency-email"
                data-testid="input-agency-email"
                type="email"
                placeholder="you@agency.com"
                value={agencyEmail}
                onChange={(e) => setAgencyEmail(e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
          <Button
            className="mt-4"
            onClick={() => toast({ title: "Profile saved" })}
            data-testid="button-save-agency"
          >
            Save Profile
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}
