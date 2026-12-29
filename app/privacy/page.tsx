import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ShadeDivider } from "@/components/motion";
import { studio, imagery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How A CONCEPT Architecture Studio handles enquiry details sent through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy" accent="in plain words"
        text="What happens to the details you send through this website — stated plainly, with the parts the studio still needs to confirm marked as such."
        image={imagery.wayanadMist} alt="Illustrative mist over green hills" />
      <ShadeDivider tone="cream" />
      <section data-shade="2" className="shade-section"><div className="mx-auto max-w-3xl px-5 py-16 pb-24 sm:px-8">
        <div className="space-y-10 leading-relaxed" style={{ color: "var(--muted)" }}>
          <div>
            <h2 className="font-mont text-2xl font-bold" style={{ color: "var(--text)" }}>What we collect</h2>
            <p className="mt-3">Only what you type into the enquiry form: your name, phone/WhatsApp number, optional email, project type, plot location and size, and your message. This site sets no advertising or analytics cookies; it remembers only your light/dark theme choice and whether the intro film has played this session, in your own browser.</p>
          </div>
          <div>
            <h2 className="font-mont text-2xl font-bold" style={{ color: "var(--text)" }}>Why, and where it goes</h2>
            <p className="mt-3">Your enquiry is used only to respond to you about your project. When the studio&apos;s database is configured, enquiries are stored there for the studio inbox; until then, the form prepares a WhatsApp message for you to send, and that WhatsApp message is the confirmed copy. WhatsApp and Instagram are external services with their own privacy policies — links to them open in a new tab.</p>
          </div>
          <div>
            <h2 className="font-mont text-2xl font-bold" style={{ color: "var(--text)" }}>Retention &amp; your choices</h2>
            <p className="mt-3">The studio&apos;s formal retention period is still to be confirmed and will be stated here once set. In the meantime, you can ask for your enquiry details to be deleted at any time by writing to <a href={`mailto:${studio.email}`} className="font-semibold underline underline-offset-4">{studio.email}</a> or messaging <a href={studio.whatsapp} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">{studio.phoneDisplay}</a> on WhatsApp.</p>
          </div>
          <div>
            <h2 className="font-mont text-2xl font-bold" style={{ color: "var(--text)" }}>Imagery on this site</h2>
            <p className="mt-3">Where the studio has supplied its own project imagery and films, those are shown; any remaining imagery is illustrative atmosphere, labelled as such. Recognition claims link to the original Instagram posts so you can see the source.</p>
          </div>
          <p><Link href="/contact" className="btn-liquid btn-bronze">Begin a conversation</Link></p>
        </div>
      </div></section>
    </>
  );
}
