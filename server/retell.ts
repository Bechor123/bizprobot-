import type { Client } from "@shared/schema";

const RETELL_API_BASE = "https://api.retellai.com";

function getApiKey(): string | null {
  const key = process.env.RETELL_API_KEY;
  if (!key || key === "placeholder" || key.startsWith("your-") || key.length < 8) {
    return null;
  }
  return key;
}

function buildPrompt(client: Client): string {
  let services: string[] = [];
  let hours: Record<string, string> = {};
  try {
    services = JSON.parse(client.services);
  } catch {}
  try {
    hours = JSON.parse(client.hoursJson);
  } catch {}

  const hoursLines = Object.entries(hours)
    .map(([day, h]) => `${day}: ${h}`)
    .join(", ");

  return `You are an AI receptionist for ${client.businessName}, a ${services.join(", ")} business in ${client.city}, ${client.state}.
Greeting: "${client.greeting}"
Services offered: ${services.join(", ")}.
Business hours: ${hoursLines}.
Your job is to answer calls, collect caller info, qualify leads, book appointments, and text the owner (${client.ownerName}) at ${client.ownerPhone} for emergencies.`;
}

export async function createRetellAgent(
  client: Client
): Promise<{ agentId: string; phoneNumber: string } | null> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("[retell] RETELL_API_KEY not configured — returning mock agent");
    // Return a mock agent so UI flows still work end-to-end
    const mockId = `mock_agent_${Math.random().toString(36).slice(2, 10)}`;
    const area = (client.businessPhone.replace(/\D/g, "").slice(-10, -7)) || "555";
    const mockPhone = `+1${area}${Math.floor(1000000 + Math.random() * 8999999)}`;
    return { agentId: mockId, phoneNumber: mockPhone };
  }

  try {
    const res = await fetch(`${RETELL_API_BASE}/create-agent`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        agent_name: client.businessName,
        voice_id: "11labs-Adrian",
        response_engine: {
          type: "retell-llm",
          llm_id: "default",
        },
        general_prompt: buildPrompt(client),
      }),
    });
    if (!res.ok) {
      console.error("[retell] create-agent failed", res.status, await res.text());
      return null;
    }
    const data: any = await res.json();
    return {
      agentId: data.agent_id || data.agentId || "",
      phoneNumber: data.phone_number || data.phoneNumber || "",
    };
  } catch (err) {
    console.error("[retell] create-agent error", err);
    return null;
  }
}

export async function updateRetellAgent(
  agentId: string,
  client: Client
): Promise<boolean> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("[retell] RETELL_API_KEY not configured — skipping update");
    return true; // Succeeds gracefully in mock mode
  }

  try {
    const res = await fetch(`${RETELL_API_BASE}/update-agent/${agentId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        agent_name: client.businessName,
        general_prompt: buildPrompt(client),
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[retell] update-agent error", err);
    return false;
  }
}

export async function deleteRetellAgent(agentId: string): Promise<boolean> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("[retell] RETELL_API_KEY not configured — skipping delete");
    return true;
  }
  try {
    const res = await fetch(`${RETELL_API_BASE}/delete-agent/${agentId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    return res.ok;
  } catch (err) {
    console.error("[retell] delete-agent error", err);
    return false;
  }
}

export function isRetellConfigured(): boolean {
  return getApiKey() !== null;
}
