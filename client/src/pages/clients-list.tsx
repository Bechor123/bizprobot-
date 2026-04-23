import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useState } from "react";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SubscriptionBadge } from "@/components/status-badge";
import { Plus, Search, Users, ArrowUpRight } from "lucide-react";
import type { Client } from "@shared/schema";

type ClientWithCount = Client & { callCount: number };

export default function ClientsList() {
  const [q, setQ] = useState("");
  const { data, isLoading } = useQuery<ClientWithCount[]>({
    queryKey: ["/api/clients"],
  });

  const filtered = (data ?? []).filter((c) => {
    const needle = q.toLowerCase();
    if (!needle) return true;
    return (
      c.businessName.toLowerCase().includes(needle) ||
      c.ownerName.toLowerCase().includes(needle) ||
      c.city.toLowerCase().includes(needle)
    );
  });

  return (
    <AppShell>
      <PageHeader
        title="Clients"
        subtitle={`${data?.length ?? 0} total — manage AI receptionists per account.`}
        actions={
          <Link href="/clients/new">
            <a>
              <Button data-testid="button-list-add-client" className="gap-2">
                <Plus className="h-4 w-4" /> Add Client
              </Button>
            </a>
          </Link>
        }
      />

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          data-testid="input-search-clients"
          placeholder="Search by name, owner, or city..."
          className="pl-9"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="py-16 text-center border-card-border">
          <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Users className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-foreground">
            {q ? "No clients match your search" : "No clients yet"}
          </p>
          <p className="text-xs text-muted-foreground mt-1 mb-5">
            {q ? "Try a different search term." : "Add your first client to get started."}
          </p>
          {!q && (
            <Link href="/clients/new">
              <a>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" /> Add Client
                </Button>
              </a>
            </Link>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((c) => (
            <Link key={c.id} href={`/clients/${c.id}`}>
              <a>
                <Card
                  className="p-5 border-card-border hover:border-primary/40 transition-colors cursor-pointer"
                  data-testid={`card-client-${c.id}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold text-foreground">{c.businessName}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {c.city}, {c.state}
                      </div>
                    </div>
                    <SubscriptionBadge status={c.subscriptionStatus} />
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Owner
                      </div>
                      <div className="text-xs text-foreground mt-0.5 truncate">
                        {c.ownerName}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Calls
                      </div>
                      <div className="text-xs text-foreground mt-0.5 tabular-nums">
                        {c.callCount}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        MRR
                      </div>
                      <div className="text-xs text-foreground mt-0.5 tabular-nums">
                        ${c.subscriptionPrice}/mo
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-primary flex items-center gap-1 font-medium">
                    View details <ArrowUpRight className="h-3 w-3" />
                  </div>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      )}
    </AppShell>
  );
}
