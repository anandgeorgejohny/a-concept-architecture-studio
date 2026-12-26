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

async function pgClient() {
  const { Pool } = await import("pg");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await pool.query(`CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT,
    project_type TEXT, location TEXT, message TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`);
  return pool;
}

export async function saveEnquiry(e: Enquiry): Promise<"postgres" | "memory"> {
  if (process.env.DATABASE_URL) {
    const pool = await pgClient();
    try {
      await pool.query(
        "INSERT INTO enquiries (id,name,phone,email,project_type,location,message,created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
        [e.id, e.name, e.phone, e.email || null, e.projectType || null, e.location || null, e.message, e.createdAt]
      );
      return "postgres";
    } finally { await pool.end(); }
  }
  memory.unshift(e);
  return "memory";
}

export async function listEnquiries(limit = 100): Promise<Enquiry[]> {
  if (process.env.DATABASE_URL) {
    const pool = await pgClient();
    try {
      const { rows } = await pool.query(
        "SELECT id,name,phone,email,project_type,location,message,created_at FROM enquiries ORDER BY created_at DESC LIMIT $1", [limit]
      );
      return rows.map((r) => ({
        id: r.id, name: r.name, phone: r.phone, email: r.email || undefined,
        projectType: r.project_type || undefined, location: r.location || undefined,
        message: r.message, createdAt: new Date(r.created_at).toISOString(),
      }));
    } finally { await pool.end(); }
  }
  return memory.slice(0, limit);
}
