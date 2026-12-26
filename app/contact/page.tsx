import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, EnquiryForm, Instagram } from "@/components/client";
import { studio, imagery } from "@/lib/data";
export const metadata: Metadata = {
  title: "Contact — Let's begin with A Concept",
  description: `Start your home, interior or landscape with A CONCEPT Architecture Studio, Wayanad. Call/WhatsApp ${studio.phoneDisplay} or send an enquiry.`,
};
const channels = [
  { icon: Phone, label: "Call the studio", value: studio.phoneDisplay, href: studio.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat instantly", href: studio.whatsapp },
  { icon: Mail, label: "Email", value: studio.email, href: `mailto:${studio.email}` },
  { icon: Instagram, label: "Instagram", value: studio.instagramHandle, href: studio.instagram },
];
export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Begin a conversation" title="Let's begin" accent="with A Concept!"
        text="A plot in Wayanad, a family home anywhere in Kerala, an interior that needs warmth, a garden that needs a soul — tell us the dream. The studio reads every enquiry personally."
        image={imagery.garden} alt="Green garden — illustrative imagery" />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 pb-24 sm:px-8 lg:grid-cols-[1fr_1.25fr]">
        <Reveal>
          <div className="space-y-4">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                className="neu group flex items-center gap-5 rounded-[1.5rem] p-5 transition-transform duration-500 hover:-translate-y-1">
                <span className="liquid flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl p-3.5" style={{ color: "var(--bronze)" }}>
                  <Icon size={22} className="relative z-10" />
                </span>
                <span>
                  <span className="block text-[.65rem] tracking-[.26em] uppercase" style={{ color: "var(--faint)" }}>{label}</span>
                  <span className="font-display mt-0.5 block text-lg tracking-wide">{value}</span>
                </span>
              </a>
            ))}
            <div className="liquid rounded-[1.5rem] p-6">
              <p className="relative z-10 flex items-center gap-2.5 font-semibold"><MapPin size={17} style={{ color: "var(--bronze)" }} /> {studio.base}</p>
              <p className="relative z-10 mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Work is rooted in Wayanad — Sulthan Bathery, Kenichira, Nadavayal, Mananthavady — with projects
                reaching Kochi and beyond. Wherever your land is in Kerala, begin with a message.
              </p>
              <p className="font-serif-i relative z-10 mt-4" style={{ color: "var(--bronze2)" }}>Founded by {studio.founder}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={.12}><EnquiryForm /></Reveal>
      </section>
    </>
  );
}
