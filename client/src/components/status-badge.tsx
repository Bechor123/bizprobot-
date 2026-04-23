import { cn } from "@/lib/utils";

export function SubscriptionBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    trial: "bg-primary/15 text-primary border border-primary/20",
    paused: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20",
    cancelled: "bg-muted text-muted-foreground border border-border",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize",
        styles[status] ?? styles.cancelled
      )}
      data-testid={`badge-status-${status}`}
    >
      {status}
    </span>
  );
}

export function IntentBadge({ intent }: { intent: string }) {
  const styles: Record<string, string> = {
    emergency: "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/20",
    appointment_request: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    quote_request: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20",
    general_inquiry: "bg-muted text-muted-foreground border border-border",
    other: "bg-muted text-muted-foreground border border-border",
  };
  const labels: Record<string, string> = {
    emergency: "Emergency",
    appointment_request: "Appointment",
    quote_request: "Quote",
    general_inquiry: "Inquiry",
    other: "Other",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        styles[intent] ?? styles.other
      )}
      data-testid={`badge-intent-${intent}`}
    >
      {labels[intent] ?? intent}
    </span>
  );
}
