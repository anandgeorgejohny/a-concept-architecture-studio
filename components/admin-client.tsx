"use client";
import { useState, FormEvent } from "react";
import { Lock, Inbox, Phone, Mail, MapPin, RefreshCw } from "lucide-react";
import type { Enquiry } from "@/lib/store";

export function AdminClient() {
  const [token, setToken] = useState("");
  const [enquiries, setEnquiries] = useState<Enquiry[] | null>(null);
  const [storage, setStorage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(t: string) {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/admin/enquiries", { headers: { "x-admin-token": t } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not load enquiries.");
      setEnquiries(data.enquiries); setStorage(data.storage);
      /* Token kept in memory only — never persisted to web storage. */
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load enquiries.");
      setEnquiries(null);
    } finally { setLoading(false); }
  }
  function submit(e: FormEvent) { e.preventDefault(); load(token); }

  if (!enquiries) {
    return (
      <form onSubmit={submit} className="liquid mx-auto max-w-md rounded-[1.8rem] p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--bronze)", color: "#14100a" }}>
          <Lock size={24} />
        </span>
        <h2 className="font-display relative z-10 mt-5 text-2xl tracking-wide uppercase">Studio inbox</h2>
        <p className="relative z-10 mt-2 text-sm" style={{ color: "var(--muted)" }}>
          Enter the studio admin token (the <code>ADMIN_TOKEN</code> set on the server) to view website enquiries.
        </p>
        <label htmlFor="admin-token" className="sr-only">Admin token</label>
        <input id="admin-token" type="password" value={token} onChange={(e) => setToken(e.target.value)}
          className="field relative z-10 mt-6 text-center" placeholder="Admin token" autoComplete="current-password" />
        {error && <p role="alert" className="relative z-10 mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm">{error}</p>}
        <button type="submit" disabled={loading || !token} className="btn-liquid btn-bronze relative z-10 mt-6 w-full justify-center disabled:opacity-60">
          {loading ? "Unlocking…" : "Unlock inbox"}
        </button>
      </form>
    );
  }

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-2.5 font-semibold"><Inbox size={19} style={{ color: "var(--bronze)" }} />
          {enquiries.length} enquir{enquiries.length === 1 ? "y" : "ies"}
          <span className="liquid rounded-full px-3 py-1 text-xs font-medium">{storage === "postgres" ? "Postgres storage" : "In-memory (set DATABASE_URL to persist)"}</span>
        </p>
        <span className="flex gap-2">
          <button onClick={() => load(token)} disabled={loading} className="btn-liquid !px-4 !py-2.5 text-sm">
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <button onClick={() => { setEnquiries(null); setToken(""); setStorage(""); }} className="btn-liquid !px-4 !py-2.5 text-sm">
            <Lock size={15} /> Lock
          </button>
        </span>
      </div>
      {enquiries.length === 0 ? (
        <div className="liquid rounded-[1.8rem] p-12 text-center">
          <p className="font-serif-i relative z-10 text-2xl">No enquiries yet.</p>
          <p className="relative z-10 mt-2 text-sm" style={{ color: "var(--muted)" }}>When someone begins with A Concept on the website, their message will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((e) => (
            <article key={e.id} className="neu rounded-[1.5rem] p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl tracking-wide">{e.name}</h3>
                  <p className="mt-1 text-xs" style={{ color: "var(--faint)" }}>
                    {new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                    {e.projectType ? ` · ${e.projectType}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                  <a href={`tel:${e.phone}`} className="liquid flex items-center gap-1.5 rounded-full px-3.5 py-2 font-medium"><Phone size={13} className="relative z-10" /><span className="relative z-10">{e.phone}</span></a>
                  {e.email && <a href={`mailto:${e.email}`} className="liquid flex items-center gap-1.5 rounded-full px-3.5 py-2 font-medium"><Mail size={13} className="relative z-10" /><span className="relative z-10">{e.email}</span></a>}
                </div>
              </div>
              {e.location && <p className="mt-3 flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}><MapPin size={14} />{e.location}</p>}
              <p className="mt-3 leading-relaxed whitespace-pre-wrap" style={{ color: "var(--muted)" }}>{e.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
