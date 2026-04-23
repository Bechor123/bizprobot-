import { useParams, useLocation, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { SubscriptionBadge, IntentBadge } from "@/components/status-badge";
import {
  formatPhone,
  formatDuration,
  formatDateTime,
  parseServices,
  parseHours,
  DAYS,
} from "@/lib/format";
import {
  Phone, Mail, MapPin, Clock, Briefcase, RefreshCw, Trash2,
  ArrowLeft, Bot, Calendar, BarChart3, Save,
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Client, CallLog, UpdateClient } from "@shared/schema";
import { SUBSCRIPTION_STATUS_OPTIONS } from "@shared/schema";

type ClientDetail = Client & { calls: CallLog[] };

export default function ClientDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const id = Number(params.id);

  const { data, isLoading } = useQuery<ClientDetail>({
    queryKey: ["/api/clients", id],
  });

  const syncAgent = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/clients/${id}/sync-agent`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/clients", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      toast({ title: "Agent synced", description: "Retell agent is up to date." });
    },
    onError: () => {
      toast({ title: "Sync failed", variant: "destructive" });
    },
  });

  const deleteClient = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("DELETE", `/api/clients/${id}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({ title: "Client deleted" });
      setLocation("/");
    },
  });

  if (isLoading) {
    return (
      <AppShell>
        <Skeleton className="h-8 w-64 mb-6" />
        <Skeleton className="h-96 w-full" />
      </AppShell>
    );
  }

  if (!data) {
    return (
      <AppShell>
        <div className="text-center py-16">
          <p className="text-lg font-medium">Client not found</p>
          <Link href="/">
            <a>
              <Button variant="outline" className="mt-4">Back to dashboard</Button>
            </a>
          </Link>
        </div>
      </AppShell>
    );
  }

  const services = parseServices(data.services);
  const hours = parseHours(data.hoursJson);
  const now = Math.floor(Date.now() / 1000);
  const weekAgo = now - 7 * 86400;
  const callsThisWeek = data.calls.filter((c) => c.timestamp >= weekAgo).length;
  const avgDuration =
    data.calls.length > 0
      ? Math.round(data.calls.reduce((s, c) => s + c.duration, 0) / data.calls.length)
      : 0;

  return (
    <AppShell>
      <div className="mb-4">
        <Link href="/">
          <a className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" data-testid="link-back-dashboard">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
          </a>
        </Link>
      </div>

      <PageHeader
        title={
          <div className="flex items-center gap-3 flex-wrap">
            <span>{data.businessName}</span>
            <SubscriptionBadge status={data.subscriptionStatus} />
          </div>
        }
        subtitle={`${data.city}, ${data.state} · ${formatPhone(data.businessPhone)}`}
      />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="calls" data-testid="tab-calls">
            Call Logs <span className="ml-1.5 text-xs text-muted-foreground">({data.calls.length})</span>
          </TabsTrigger>
          <TabsTrigger value="settings" data-testid="tab-settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
            <StatBlock label="Total Calls" value={data.calls.length} icon={Phone} />
            <StatBlock label="Calls This Week" value={callsThisWeek} icon={Calendar} />
            <StatBlock label="Avg Duration" value={formatDuration(avgDuration)} icon={BarChart3} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="p-5 border-card-border">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" /> Business Info
              </h3>
              <dl className="space-y-3 text-sm">
                <InfoRow icon={Phone} label="Business Phone" value={formatPhone(data.businessPhone)} />
                <InfoRow icon={MapPin} label="Location" value={`${data.city}, ${data.state}`} />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Services</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {services.map((s) => (
                      <span key={s} className="inline-flex items-center px-2 py-0.5 rounded-md bg-muted text-foreground text-xs font-medium">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </Card>

            <Card className="p-5 border-card-border">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" /> Owner Contact
              </h3>
              <dl className="space-y-3 text-sm">
                <InfoRow icon={Briefcase} label="Name" value={data.ownerName} />
                <InfoRow icon={Mail} label="Email" value={data.ownerEmail} />
                <InfoRow icon={Phone} label="Cell" value={formatPhone(data.ownerPhone)} />
              </dl>
            </Card>

            <Card className="p-5 border-card-border">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> Business Hours
              </h3>
              <dl className="space-y-1.5 text-sm">
                {DAYS.map((d) => (
                  <div key={d.key} className="flex justify-between">
                    <dt className="text-muted-foreground">{d.label}</dt>
                    <dd className="text-foreground font-medium tabular-nums">
                      {hours[d.key] || "—"}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>

            <Card className="p-5 border-card-border">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" /> Retell Agent
              </h3>
              {data.retellAgentId ? (
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Agent ID</div>
                    <div className="font-mono text-xs bg-muted px-2 py-1 rounded" data-testid="text-agent-id">
                      {data.retellAgentId}
                    </div>
                  </div>
                  {data.retellPhoneNumber && (
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Forwarding Number</div>
                      <div className="font-mono text-sm">{formatPhone(data.retellPhoneNumber)}</div>
                    </div>
                  )}
                  <div className="pt-2">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Current Greeting</div>
                    <p className="text-sm text-foreground italic">"{data.greeting}"</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No agent configured yet.</p>
              )}
              <Button
                data-testid="button-sync-agent"
                onClick={() => syncAgent.mutate()}
                disabled={syncAgent.isPending}
                variant="outline"
                className="mt-4 gap-2 w-full"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${syncAgent.isPending ? "animate-spin" : ""}`} />
                {syncAgent.isPending ? "Syncing..." : "Sync Agent"}
              </Button>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="calls">
          <CallLogsTable calls={data.calls} />
        </TabsContent>

        <TabsContent value="settings">
          <SettingsTab client={data} onDelete={() => deleteClient.mutate()} deleting={deleteClient.isPending} />
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

function StatBlock({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card className="p-4 border-card-border">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-md bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="text-lg font-semibold text-foreground tabular-nums">{value}</div>
        </div>
      </div>
    </Card>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-3.5 w-3.5 text-muted-foreground mt-0.5" />
      <div className="flex-1">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm text-foreground">{value}</div>
      </div>
    </div>
  );
}

function CallLogsTable({ calls }: { calls: CallLog[] }) {
  if (calls.length === 0) {
    return (
      <Card className="py-16 text-center border-card-border">
        <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
          <Phone className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-foreground">No calls yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Calls will appear here once the agent starts receiving them.
        </p>
      </Card>
    );
  }
  return (
    <Card className="overflow-hidden border-card-border">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/30">
            <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3 font-medium">Date / Time</th>
              <th className="px-5 py-3 font-medium">Caller</th>
              <th className="px-5 py-3 font-medium">Duration</th>
              <th className="px-5 py-3 font-medium">Intent</th>
              <th className="px-5 py-3 font-medium">Summary</th>
              <th className="px-5 py-3 font-medium text-right">Resolved</th>
            </tr>
          </thead>
          <tbody>
            {calls.map((c) => (
              <tr key={c.id} className="border-t border-border align-top" data-testid={`row-call-${c.id}`}>
                <td className="px-5 py-3.5 whitespace-nowrap text-foreground">
                  {formatDateTime(c.timestamp)}
                </td>
                <td className="px-5 py-3.5 font-mono text-xs whitespace-nowrap">
                  {formatPhone(c.callerNumber)}
                </td>
                <td className="px-5 py-3.5 tabular-nums text-foreground whitespace-nowrap">
                  {formatDuration(c.duration)}
                </td>
                <td className="px-5 py-3.5"><IntentBadge intent={c.intent} /></td>
                <td className="px-5 py-3.5 text-foreground max-w-md">{c.summary}</td>
                <td className="px-5 py-3.5 text-right">
                  {c.resolved ? (
                    <span className="text-emerald-500 text-xs font-medium">✓ Yes</span>
                  ) : (
                    <span className="text-amber-500 text-xs font-medium">Pending</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function SettingsTab({
  client,
  onDelete,
  deleting,
}: {
  client: Client;
  onDelete: () => void;
  deleting: boolean;
}) {
  const { toast } = useToast();
  const [form, setForm] = useState({
    businessName: client.businessName,
    ownerName: client.ownerName,
    ownerEmail: client.ownerEmail,
    ownerPhone: client.ownerPhone,
    businessPhone: client.businessPhone,
    city: client.city,
    state: client.state,
    greeting: client.greeting,
    subscriptionStatus: client.subscriptionStatus,
    subscriptionPrice: client.subscriptionPrice,
    services: parseServices(client.services).join(", "),
    notes: client.notes ?? "",
  });

  const save = useMutation({
    mutationFn: async () => {
      const payload: UpdateClient = {
        ...form,
        services: JSON.stringify(
          form.services.split(",").map((s) => s.trim()).filter(Boolean)
        ),
        subscriptionPrice: Number(form.subscriptionPrice),
      };
      const res = await apiRequest("PATCH", `/api/clients/${client.id}`, payload);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/clients", client.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({ title: "Changes saved" });
    },
    onError: () => toast({ title: "Save failed", variant: "destructive" }),
  });

  const field = (key: keyof typeof form, label: string, type = "text") => (
    <div>
      <Label htmlFor={`field-${key}`}>{label}</Label>
      <Input
        id={`field-${key}`}
        data-testid={`input-${key}`}
        type={type}
        value={form[key] as any}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className="mt-1.5"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <Card className="p-5 border-card-border">
        <h3 className="text-sm font-semibold mb-4">Client Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {field("businessName", "Business Name")}
          {field("businessPhone", "Business Phone")}
          {field("city", "City")}
          {field("state", "State")}
          {field("ownerName", "Owner Name")}
          {field("ownerEmail", "Owner Email")}
          {field("ownerPhone", "Owner Cell")}
          {field("services", "Services (comma separated)")}
        </div>
        <div className="mt-4">
          <Label htmlFor="field-greeting">AI Greeting</Label>
          <Textarea
            id="field-greeting"
            data-testid="input-greeting"
            value={form.greeting}
            onChange={(e) => setForm((f) => ({ ...f, greeting: e.target.value }))}
            className="mt-1.5"
            rows={2}
          />
        </div>
        <div className="mt-4">
          <Label htmlFor="field-notes">Internal Notes</Label>
          <Textarea
            id="field-notes"
            data-testid="input-notes"
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            className="mt-1.5"
            rows={3}
          />
        </div>
      </Card>

      <Card className="p-5 border-card-border">
        <h3 className="text-sm font-semibold mb-4">Subscription</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Status</Label>
            <Select
              value={form.subscriptionStatus}
              onValueChange={(v) => setForm((f) => ({ ...f, subscriptionStatus: v }))}
            >
              <SelectTrigger className="mt-1.5" data-testid="select-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SUBSCRIPTION_STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {field("subscriptionPrice", "Monthly Price (USD)", "number")}
        </div>
      </Card>

      <div className="flex justify-end">
        <Button data-testid="button-save-settings" onClick={() => save.mutate()} disabled={save.isPending} className="gap-2">
          <Save className="h-4 w-4" /> {save.isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <Card className="p-5 border-destructive/30 bg-destructive/5">
        <h3 className="text-sm font-semibold text-destructive mb-1">Danger Zone</h3>
        <p className="text-xs text-muted-foreground mb-4">
          Deleting a client removes the Retell agent and all call history. This cannot be undone.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="gap-2" data-testid="button-delete-client">
              <Trash2 className="h-4 w-4" /> Delete Client
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete {client.businessName}?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove the client, their Retell agent, and all call logs.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
              <AlertDialogAction
                data-testid="button-confirm-delete"
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={onDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete forever"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Card>
    </div>
  );
}
