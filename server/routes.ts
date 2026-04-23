import type { Express } from "express";
import type { Server } from "node:http";
import { storage } from "./storage";
import { insertClientSchema, updateClientSchema, insertCallLogSchema } from "@shared/schema";
import { createRetellAgent, updateRetellAgent, deleteRetellAgent, isRetellConfigured } from "./retell";
import { seedIfEmpty } from "./seed";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  seedIfEmpty();

  // ---- Clients ----
  app.get("/api/clients", (_req, res) => {
    const clients = storage.listClients();
    const allCalls = storage.listAllCalls();
    const enriched = clients.map((c) => ({
      ...c,
      callCount: allCalls.filter((call) => call.clientId === c.id).length,
    }));
    res.json(enriched);
  });

  app.get("/api/clients/:id", (req, res) => {
    const id = Number(req.params.id);
    const client = storage.getClient(id);
    if (!client) return res.status(404).json({ message: "Client not found" });
    const calls = storage.listCalls(id);
    res.json({ ...client, calls });
  });

  app.post("/api/clients", async (req, res) => {
    const parsed = insertClientSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid payload", errors: parsed.error.flatten() });
    }
    const client = storage.createClient(parsed.data);
    // attempt retell agent creation (mock if no key)
    const agent = await createRetellAgent(client);
    if (agent) {
      const updated = storage.updateClient(client.id, {
        retellAgentId: agent.agentId,
        retellPhoneNumber: agent.phoneNumber,
      } as any);
      return res.json(updated);
    }
    res.json(client);
  });

  app.patch("/api/clients/:id", async (req, res) => {
    const id = Number(req.params.id);
    const parsed = updateClientSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid payload", errors: parsed.error.flatten() });
    }
    const existing = storage.getClient(id);
    if (!existing) return res.status(404).json({ message: "Not found" });
    const updated = storage.updateClient(id, parsed.data);
    res.json(updated);
  });

  app.delete("/api/clients/:id", async (req, res) => {
    const id = Number(req.params.id);
    const client = storage.getClient(id);
    if (!client) return res.status(404).json({ message: "Not found" });
    if (client.retellAgentId) {
      await deleteRetellAgent(client.retellAgentId);
    }
    storage.deleteClient(id);
    res.json({ success: true });
  });

  app.post("/api/clients/:id/sync-agent", async (req, res) => {
    const id = Number(req.params.id);
    const client = storage.getClient(id);
    if (!client) return res.status(404).json({ message: "Not found" });

    if (client.retellAgentId) {
      const ok = await updateRetellAgent(client.retellAgentId, client);
      return res.json({ success: ok, agentId: client.retellAgentId });
    }
    const agent = await createRetellAgent(client);
    if (agent) {
      const updated = storage.updateClient(id, {
        retellAgentId: agent.agentId,
        retellPhoneNumber: agent.phoneNumber,
      } as any);
      return res.json({ success: true, agentId: agent.agentId, client: updated });
    }
    res.status(500).json({ success: false });
  });

  // ---- Call Logs ----
  app.get("/api/clients/:id/calls", (req, res) => {
    const id = Number(req.params.id);
    res.json(storage.listCalls(id));
  });

  app.post("/api/calls/webhook", (req, res) => {
    // Accept either our internal shape or Retell's shape
    const body = req.body || {};
    const payload = {
      clientId: Number(body.clientId ?? body.client_id ?? 0),
      callerNumber: body.callerNumber ?? body.from_number ?? body.caller_number ?? "unknown",
      duration: Number(body.duration ?? body.call_duration ?? 0),
      summary: body.summary ?? body.call_summary ?? "No summary",
      intent: body.intent ?? "other",
      resolved: body.resolved ?? 1,
      timestamp: Number(body.timestamp ?? Math.floor(Date.now() / 1000)),
    };
    const parsed = insertCallLogSchema.safeParse(payload);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid payload", errors: parsed.error.flatten() });
    }
    const log = storage.createCallLog(parsed.data);
    res.json(log);
  });

  // ---- Dashboard stats ----
  app.get("/api/stats", (_req, res) => {
    const clients = storage.listClients();
    const allCalls = storage.listAllCalls();

    const now = Math.floor(Date.now() / 1000);
    const startOfDay = Math.floor(new Date().setHours(0, 0, 0, 0) / 1000);
    const startOfMonth = Math.floor(new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime() / 1000);

    const activeClients = clients.filter(
      (c) => c.subscriptionStatus === "active" || c.subscriptionStatus === "trial"
    );
    const paidClients = clients.filter((c) => c.subscriptionStatus === "active");

    const callsToday = allCalls.filter((c) => c.timestamp >= startOfDay).length;
    const callsThisMonth = allCalls.filter((c) => c.timestamp >= startOfMonth).length;
    const totalMRR = paidClients.reduce((sum, c) => sum + (c.subscriptionPrice || 0), 0);

    res.json({
      totalClients: clients.length,
      activeClients: activeClients.length,
      totalCallsToday: callsToday,
      totalCallsThisMonth: callsThisMonth,
      totalMRR,
      retellConfigured: isRetellConfigured(),
    });
  });

  app.get("/api/retell/status", (_req, res) => {
    res.json({ configured: isRetellConfigured() });
  });

  return httpServer;
}
