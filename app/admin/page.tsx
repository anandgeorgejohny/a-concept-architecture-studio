import type { Metadata } from "next";
import { AdminClient } from "@/components/admin-client";
export const metadata: Metadata = { title: "Studio Inbox", robots: { index: false, follow: false } };
export default function AdminPage() {
  return (
    <section data-shade="2" className="shade-section"><div className="mx-auto max-w-4xl px-5 pt-40 pb-24 sm:px-8">
      <p className="eyebrow text-center" style={{ color: "var(--bronze)" }}>A CONCEPT Architecture Studio</p>
      <h1 className="font-display mt-3 mb-12 text-center text-4xl font-medium uppercase sm:text-5xl">Enquiry inbox</h1>
      <AdminClient />
    </div></section>
  );
}
