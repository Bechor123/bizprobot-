import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { AppShell, PageHeader } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Check, X, Phone } from "lucide-react";
import { DAYS } from "@/lib/format";
import { cn } from "@/lib/utils";

type FormState = {
  businessName: string;
  city: string;
  state: string;
  businessPhone: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  services: string[];
  hours: Record<string, string>;
  greeting: string;
  subscriptionPrice: number;
};

const defaultHours: Record<string, string> = {
  mon: "8am-6pm",
  tue: "8am-6pm",
  wed: "8am-6pm",
  thu: "8am-6pm",
  fri: "8am-6pm",
  sat: "9am-2pm",
  sun: "Closed",
};

export default function ClientNew() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    businessName: "",
    city: "",
    state: "",
    businessPhone: "",
    ownerName: "",
    ownerEmail: "",
    ownerPhone: "",
    services: [],
    hours: { ...defaultHours },
    greeting: "",
    subscriptionPrice: 199,
  });
  const [serviceInput, setServiceInput] = useState("");

  const create = useMutation({
    mutationFn: async () => {
      const payload = {
        businessName: form.businessName,
        ownerName: form.ownerName,
        ownerEmail: form.ownerEmail,
        ownerPhone: form.ownerPhone,
        businessPhone: form.businessPhone,
        services: JSON.stringify(form.services),
        hoursJson: JSON.stringify(form.hours),
        greeting: form.greeting || `Thank you for calling ${form.businessName}`,
        city: form.city,
        state: form.state,
        subscriptionStatus: "trial",
        subscriptionPrice: Number(form.subscriptionPrice),
        notes: "",
      };
      const res = await apiRequest("POST", "/api/clients", payload);
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({ title: "Client created", description: "Retell agent provisioning started." });
      setLocation(`/clients/${data.id}`);
    },
    onError: () => toast({ title: "Failed to create client", variant: "destructive" }),
  });

  const canProceed = () => {
    if (step === 1) return form.businessName && form.city && form.state && form.businessPhone;
    if (step === 2) return form.ownerName && form.ownerEmail && form.ownerPhone;
    if (step === 3) return form.services.length > 0 && form.greeting;
    return true;
  };

  const addService = () => {
    const v = serviceInput.trim();
    if (!v) return;
    if (!form.services.includes(v)) {
      setForm((f) => ({ ...f, services: [...f.services, v] }));
    }
    setServiceInput("");
  };

  const removeService = (s: string) =>
    setForm((f) => ({ ...f, services: f.services.filter((x) => x !== s) }));

  return (
    <AppShell>
      <div className="mb-4">
        <Link href="/">
          <a className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </a>
        </Link>
      </div>
      <PageHeader
        title="Add Client"
        subtitle="Onboard a new contractor or roofer and provision their AI receptionist."
      />

      <div className="mb-8">
        <StepIndicator step={step} />
      </div>

      <Card className="p-6 md:p-8 border-card-border">
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold">Business Information</h2>
            <div>
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                data-testid="input-business-name"
                placeholder="Mike's Roofing & Gutters"
                value={form.businessName}
                onChange={(e) => setForm((f) => ({ ...f, businessName: e.target.value }))}
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  data-testid="input-city"
                  placeholder="Austin"
                  value={form.city}
                  onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  data-testid="input-state"
                  placeholder="TX"
                  value={form.state}
                  onChange={(e) => setForm((f) => ({ ...f, state: e.target.value.toUpperCase().slice(0, 2) }))}
                  className="mt-1.5"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="businessPhone">Business Phone (the number customers call)</Label>
              <Input
                id="businessPhone"
                data-testid="input-business-phone"
                placeholder="+1 512 555 0000"
                value={form.businessPhone}
                onChange={(e) => setForm((f) => ({ ...f, businessPhone: e.target.value }))}
                className="mt-1.5"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold">Owner Information</h2>
            <p className="text-xs text-muted-foreground">
              The owner's cell is used for urgent/emergency call forwarding via text.
            </p>
            <div>
              <Label htmlFor="ownerName">Owner Name</Label>
              <Input
                id="ownerName"
                data-testid="input-owner-name"
                placeholder="Mike Thompson"
                value={form.ownerName}
                onChange={(e) => setForm((f) => ({ ...f, ownerName: e.target.value }))}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="ownerEmail">Owner Email</Label>
              <Input
                id="ownerEmail"
                data-testid="input-owner-email"
                type="email"
                placeholder="mike@example.com"
                value={form.ownerEmail}
                onChange={(e) => setForm((f) => ({ ...f, ownerEmail: e.target.value }))}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="ownerPhone">Owner Cell Phone</Label>
              <Input
                id="ownerPhone"
                data-testid="input-owner-phone"
                placeholder="+1 512 555 1234"
                value={form.ownerPhone}
                onChange={(e) => setForm((f) => ({ ...f, ownerPhone: e.target.value }))}
                className="mt-1.5"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-base font-semibold">AI Receptionist Setup</h2>
            <div>
              <Label>Services</Label>
              <p className="text-xs text-muted-foreground mb-2">
                Add the services this business offers. Press Enter to add each one.
              </p>
              <div className="flex gap-2">
                <Input
                  data-testid="input-service"
                  placeholder="e.g. Roofing, Gutters, Siding..."
                  value={serviceInput}
                  onChange={(e) => setServiceInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addService();
                    }
                  }}
                />
                <Button type="button" variant="outline" onClick={addService} data-testid="button-add-service">Add</Button>
              </div>
              {form.services.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {form.services.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-medium"
                    >
                      {s}
                      <button type="button" onClick={() => removeService(s)} data-testid={`button-remove-service-${s}`}>
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <Label>Business Hours</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                {DAYS.map((d) => (
                  <div key={d.key} className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground w-20 shrink-0">{d.label}</span>
                    <Input
                      data-testid={`input-hours-${d.key}`}
                      value={form.hours[d.key] ?? ""}
                      placeholder="8am-6pm or Closed"
                      onChange={(e) =>
                        setForm((f) => ({ ...f, hours: { ...f.hours, [d.key]: e.target.value } }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="greeting">AI Greeting</Label>
              <p className="text-xs text-muted-foreground mb-2">
                The first thing callers hear when the AI answers.
              </p>
              <Textarea
                id="greeting"
                data-testid="input-greeting"
                placeholder={`Thank you for calling ${form.businessName || "your business"}, how can I help you today?`}
                value={form.greeting}
                onChange={(e) => setForm((f) => ({ ...f, greeting: e.target.value }))}
                rows={3}
              />

              <div className="mt-4 rounded-lg border border-border bg-muted/40 p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  <Phone className="h-3.5 w-3.5" /> Preview
                </div>
                <p className="text-sm italic text-foreground" data-testid="text-greeting-preview">
                  "{form.greeting || `Thank you for calling ${form.businessName || "your business"}, how can I help you today?`}"
                </p>
              </div>
            </div>

            <div>
              <Label htmlFor="price">Monthly Subscription Price (USD)</Label>
              <Input
                id="price"
                data-testid="input-price"
                type="number"
                value={form.subscriptionPrice}
                onChange={(e) => setForm((f) => ({ ...f, subscriptionPrice: Number(e.target.value) }))}
                className="mt-1.5 max-w-xs"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <Button
            variant="ghost"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            data-testid="button-prev-step"
          >
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          {step < 3 ? (
            <Button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              data-testid="button-next-step"
              className="gap-2"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={() => create.mutate()}
              disabled={!canProceed() || create.isPending}
              data-testid="button-create-client"
              className="gap-2"
            >
              <Check className="h-4 w-4" />
              {create.isPending ? "Creating..." : "Create Client & Provision Agent"}
            </Button>
          )}
        </div>
      </Card>
    </AppShell>
  );
}

function StepIndicator({ step }: { step: number }) {
  const steps = ["Business Info", "Owner Info", "AI Setup"];
  return (
    <div className="flex items-center gap-2">
      {steps.map((label, i) => {
        const n = i + 1;
        const active = n === step;
        const done = n < step;
        return (
          <div key={label} className="flex items-center flex-1">
            <div
              className={cn(
                "h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold border transition-colors",
                done && "bg-primary text-primary-foreground border-primary",
                active && "bg-primary/15 text-primary border-primary",
                !done && !active && "bg-muted text-muted-foreground border-border"
              )}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : n}
            </div>
            <div className={cn("ml-2 text-xs font-medium", active ? "text-foreground" : "text-muted-foreground")}>
              {label}
            </div>
            {n < steps.length && (
              <div className={cn("flex-1 h-px mx-3", done ? "bg-primary" : "bg-border")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
