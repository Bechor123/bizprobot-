import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SubscriptionBadge } from "@/components/status-badge";
import { Users, Phone, DollarSign, Activity, ArrowUpRight, Plus, AlertCircle } from "lucide-react";
import type { Client } from "@shared/schema";

type Stats = {
  totalClients: number;
  activeClients: number;
  totalCallsToday: number;
  totalCallsThisMonth: number;
  totalMRR: number;
  retellConfigured: boolean;
};

type ClientWithCount = Client & { callCount: number };

function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  loading,
  testId,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  loading?: boolean;
  testId: string;
}) {
  return (
    <Card className="p-5 border-card-border" data-testid={testId}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
            {label}
          </p>
          {loading ? (
            <Skeleton className="h-8 w-24 mt-2" />
          ) : (
            <p className="text-2xl font-semibold tracking-tight mt-1.5 text-foreground">
              {value}
            </p>
          )}
          {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
        </div>
        <div className="h-9 w-9 rounded-md bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });
  const { data: clients, isLoading: clientsLoading } = useQuery<ClientWithCount[]>({
    queryKey: ["/api/clients"],
  });

  return (
    <AppShell>
      <PageHeader
        title="Dashboard"
        subtitle="Monitor your AI receptionist fleet and client performance."
        actions={
          <Link href="/clients/new">
            <a>
              <Button data-testid="button-header-add-client" className="gap-2">
                <Plus className="h-4 w-4" /> Add Client
              </Button>
            </a>
          </Link>
        }
      />

      {stats && !stats.retellConfigured && (
        <Card className="p-4 mb-6 border-primary/30 bg-primary/5 flex items-start gap-3" data-testid="banner-retell-warning">
          <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">
              Retell AI not connected
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Calls are being mocked. Add your{" "}
              <code className="font-mono text-[11px]">RETELL_API_KEY</code> in{" "}
              <Link href="/settings">
                <a className="text-primary underline underline-offset-2">Settings</a>
              </Link>{" "}
              to go live.
            </p>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard
          testId="kpi-total-clients"
          label="Total Clients"
          value={stats?.totalClients ?? 0}
          sub={`${stats?.activeClients ?? 0} active`}
          icon={Users}
          loading={statsLoading}
        />
        <KpiCard
          testId="kpi-active-clients"
          label="Active Clients"
          value={stats?.activeClients ?? 0}
          sub="Including trials"
          icon={Activity}
          loading={statsLoading}
        />
        <KpiCard
          testId="kpi-calls-today"
          label="Calls Today"
          value={stats?.totalCallsToday ?? 0}
          sub={`${stats?.totalCallsThisMonth ?? 0} this month`}
          icon={Phone}
          loading={statsLoading}
        />
        <KpiCard
          testId="kpi-mrr"
          label="Monthly MRR"
          value={`$${(stats?.totalMRR ?? 0).toLocaleString()}`}
          sub="Recurring revenue"
          icon={DollarSign}
          loading={statsLoading}
        />
      </div>

      <Card className="overflow-hidden border-card-border">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Clients</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Manage voice agents across all accounts.
            </p>
          </div>
        </div>

        {clientsLoading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : !clients || clients.length === 0 ? (
          <div className="py-16 text-center px-4">
            <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Users className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-foreground">No clients yet</p>
            <p className="text-xs text-muted-foreground mt-1 mb-5">
              Add your first client to get started.
            </p>
            <Link href="/clients/new">
              <a>
                <Button data-testid="button-empty-add-client" className="gap-2">
                  <Plus className="h-4 w-4" /> Add Client
                </Button>
              </a>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/30">
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Business</th>
                  <th className="px-5 py-3 font-medium">Owner</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Calls</th>
                  <th className="px-5 py-3 font-medium text-right">MRR</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr
                    key={c.id}
                    className="border-t border-border hover:bg-muted/20 transition-colors"
                    data-testid={`row-client-${c.id}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-foreground" data-testid={`text-client-name-${c.id}`}>
                        {c.businessName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {c.city}, {c.state}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="text-foreground">{c.ownerName}</div>
                      <div className="text-xs text-muted-foreground">{c.ownerEmail}</div>
                    </td>
                    <td className="px-5 py-3.5">
                      <SubscriptionBadge status={c.subscriptionStatus} />
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium text-foreground tabular-nums">
                      {c.callCount}
                    </td>
                    <td className="px-5 py-3.5 text-right text-foreground tabular-nums">
                      ${c.subscriptionPrice}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link href={`/clients/${c.id}`}>
                        <a
                          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                          data-testid={`link-view-client-${c.id}`}
                        >
                          View <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </AppShell>
  );
}
