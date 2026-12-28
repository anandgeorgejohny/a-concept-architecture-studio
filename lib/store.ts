export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  projectType?: string;
  location?: string;
  message: string;
  createdAt: string;
}

/*
 * Enquiry storage:
 * - If DATABASE_URL is set, enquiries persist in Postgres (table auto-created).
 * - Otherwise they are kept in server memory (dev/demo; cleared on restart)
 *   and the visitor is offered a WhatsApp deep link as the reliable channel.
 */
const globalStore = globalThis as unknown as { __acEnquiries?: Enquiry[] };
const memory: Enquiry[] = globalStore.__acEnquiries ?? (globalStore.__acEnquiries = []);

type PgPool = { query: (sql: string, params?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }> };
const globalPool = globalThis as unknown as { __acPool?: Promise<PgPool> };
async function pgClient(): Promise<PgPool> {
  if (!globalPool.__acPool) {
    globalPool.__acPool = (async () => {
      const { Pool } = await import("pg");
      const url = process.env.DATABASE_URL || "";
      const wantsSsl = /sslmode=(require|verify-ca|verify-full)/.test(url) || process.env.DATABASE_SSL === "1";
      const pool = new Pool({
        connectionString: url,
        connectionTimeoutMillis: 8000,
        max: 3,
        ssl: wantsSsl ? { rejectUnauthorized: true } : undefined,
      });
      await pool.query(`CREATE TABLE IF NOT EXISTS enquiries (
        id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT,
        project_type TEXT, location TEXT, message TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )`);
      return pool as unknown as PgPool;
    })().catch((e) => { globalPool.__acPool = undefined; throw e; });
  }
  return globalPool.__acPool;
}

export async function saveEnquiry(e: Enquiry): Promise<"postgres" | "memory"> {
  if (process.env.DATABASE_URL) {
    const pool = await pgClient();
    await pool.query(
      "INSERT INTO enquiries (id,name,phone,email,project_type,location,message,created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
      [e.id, e.name, e.phone, e.email || null, e.projectType || null, e.location || null, e.message, e.createdAt]
    );
    return "postgres";
  }
  memory.unshift(e);
  return "memory";
}

export async function listEnquiries(limit = 100): Promise<Enquiry[]> {
  if (process.env.DATABASE_URL) {
    const pool = await pgClient();
    const { rows } = await pool.query(
      "SELECT id,name,phone,email,project_type,location,message,created_at FROM enquiries ORDER BY created_at DESC LIMIT $1", [limit]
    );
    return rows.map((r) => ({
      id: String(r.id), name: String(r.name), phone: String(r.phone), email: r.email ? String(r.email) : undefined,
      projectType: r.project_type ? String(r.project_type) : undefined, location: r.location ? String(r.location) : undefined,
      message: String(r.message), createdAt: new Date(r.created_at as string).toISOString(),
    }));
  }
  return memory.slice(0, limit);
}
