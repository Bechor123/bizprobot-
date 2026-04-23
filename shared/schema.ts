import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const clients = sqliteTable("clients", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  businessName: text("business_name").notNull(),
  ownerName: text("owner_name").notNull(),
  ownerEmail: text("owner_email").notNull(),
  ownerPhone: text("owner_phone").notNull(),
  businessPhone: text("business_phone").notNull(),
  services: text("services").notNull(), // JSON array
  hoursJson: text("hours_json").notNull(), // JSON object
  greeting: text("greeting").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  subscriptionStatus: text("subscription_status").notNull().default("trial"),
  subscriptionPrice: integer("subscription_price").notNull().default(199),
  retellAgentId: text("retell_agent_id"),
  retellPhoneNumber: text("retell_phone_number"),
  notes: text("notes").default(""),
  createdAt: integer("created_at").notNull(),
});

export const callLogs = sqliteTable("call_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientId: integer("client_id").notNull(),
  callerNumber: text("caller_number").notNull(),
  duration: integer("duration").notNull(),
  summary: text("summary").notNull(),
  intent: text("intent").notNull(),
  resolved: integer("resolved").notNull().default(1),
  timestamp: integer("timestamp").notNull(),
});

export const insertClientSchema = createInsertSchema(clients).omit({
  id: true,
  createdAt: true,
  retellAgentId: true,
  retellPhoneNumber: true,
});

export const updateClientSchema = insertClientSchema.partial();

export const insertCallLogSchema = createInsertSchema(callLogs).omit({
  id: true,
});

export type InsertClient = z.infer<typeof insertClientSchema>;
export type UpdateClient = z.infer<typeof updateClientSchema>;
export type Client = typeof clients.$inferSelect;
export type InsertCallLog = z.infer<typeof insertCallLogSchema>;
export type CallLog = typeof callLogs.$inferSelect;

export const INTENT_OPTIONS = [
  "appointment_request",
  "quote_request",
  "emergency",
  "general_inquiry",
  "other",
] as const;

export const SUBSCRIPTION_STATUS_OPTIONS = [
  "trial",
  "active",
  "paused",
  "cancelled",
] as const;
