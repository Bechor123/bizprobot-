import { clients, callLogs } from '@shared/schema';
import type { Client, InsertClient, UpdateClient, CallLog, InsertCallLog } from '@shared/schema';
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import { eq, desc, and, gte, sql } from "drizzle-orm";

const sqlite = new Database("data.db");
sqlite.pragma("journal_mode = WAL");

// Create tables if they don't exist
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    owner_email TEXT NOT NULL,
    owner_phone TEXT NOT NULL,
    business_phone TEXT NOT NULL,
    services TEXT NOT NULL,
    hours_json TEXT NOT NULL,
    greeting TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    subscription_status TEXT NOT NULL DEFAULT 'trial',
    subscription_price INTEGER NOT NULL DEFAULT 199,
    retell_agent_id TEXT,
    retell_phone_number TEXT,
    notes TEXT DEFAULT '',
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS call_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    caller_number TEXT NOT NULL,
    duration INTEGER NOT NULL,
    summary TEXT NOT NULL,
    intent TEXT NOT NULL,
    resolved INTEGER NOT NULL DEFAULT 1,
    timestamp INTEGER NOT NULL
  );
`);

export const db = drizzle(sqlite);

export interface IStorage {
  listClients(): Client[];
  getClient(id: number): Client | undefined;
  createClient(data: InsertClient): Client;
  updateClient(id: number, data: Partial<InsertClient> & { retellAgentId?: string | null; retellPhoneNumber?: string | null }): Client | undefined;
  deleteClient(id: number): boolean;

  listCalls(clientId: number): CallLog[];
  listAllCalls(): CallLog[];
  createCallLog(data: InsertCallLog): CallLog;
  countCallsForClient(clientId: number, sinceTs?: number): number;
}

export class DatabaseStorage implements IStorage {
  listClients(): Client[] {
    return db.select().from(clients).orderBy(desc(clients.createdAt)).all();
  }

  getClient(id: number): Client | undefined {
    return db.select().from(clients).where(eq(clients.id, id)).get();
  }

  createClient(data: InsertClient): Client {
    const row = db
      .insert(clients)
      .values({
        ...data,
        createdAt: Math.floor(Date.now() / 1000),
      } as any)
      .returning()
      .get();
    return row;
  }

  updateClient(id: number, data: any): Client | undefined {
    if (Object.keys(data).length === 0) return this.getClient(id);
    db.update(clients).set(data).where(eq(clients.id, id)).run();
    return this.getClient(id);
  }

  deleteClient(id: number): boolean {
    db.delete(callLogs).where(eq(callLogs.clientId, id)).run();
    const result = db.delete(clients).where(eq(clients.id, id)).run();
    return result.changes > 0;
  }

  listCalls(clientId: number): CallLog[] {
    return db
      .select()
      .from(callLogs)
      .where(eq(callLogs.clientId, clientId))
      .orderBy(desc(callLogs.timestamp))
      .all();
  }

  listAllCalls(): CallLog[] {
    return db.select().from(callLogs).orderBy(desc(callLogs.timestamp)).all();
  }

  createCallLog(data: InsertCallLog): CallLog {
    return db.insert(callLogs).values(data).returning().get();
  }

  countCallsForClient(clientId: number, sinceTs?: number): number {
    const conditions = sinceTs
      ? and(eq(callLogs.clientId, clientId), gte(callLogs.timestamp, sinceTs))
      : eq(callLogs.clientId, clientId);
    const rows = db.select().from(callLogs).where(conditions).all();
    return rows.length;
  }
}

export const storage = new DatabaseStorage();
