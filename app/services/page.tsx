import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, Magnetic } from "@/components/client";
import { ShadeDivider } from "@/components/motion";
import { services, processSteps, imagery } from "@/lib/data";
export const metadata: Metadata = {
  title: "Services — Architecture, Interior, Landscape",
  description: "The crafts of A CONCEPT Architecture Studio, Wayanad: architecture, interior, landscape and renovation composed as one idea.",
  alternates: { canonical: "/services" },
};
export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="What we do" title="Services" accent="one composition"
        text="Architecture, interior, landscape and renovation are not separate purchases at A CONCEPT — they are one idea, drawn once and carried through every scale, from the roofline to the garden path."
        image="/media/real-gopura.webp" alt="GOPURA interior by A CONCEPT Architecture Studio" />
      <ShadeDivider tone="cream" />
      <section data-shade="2" className="shade-section"><div className="mx-auto max-w-7xl space-y-8 px-5 py-16 sm:px-8 sm:py-20">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <article id={s.slug} className="neu grid scroll-mt-28 overflow-hidden rounded-[2rem] lg:grid-cols-2">
              <div className={`relative min-h-[300px] overflow-hidden lg:min-h-[460px] ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.image} alt={`${s.title} — studio project imagery`} fill sizes="(max-width:1024px) 92vw, 48vw" quality={82} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <span aria-hidden className="font-giant mega text-image-fill absolute -bottom-3 left-5 text-[7.5rem] drop-shadow-[0_4px_18px_rgba(0,0,0,.45)]" style={{ ["--fill-img" as string]: `url(${s.image})` }}>{s.index}</span>
                <span className="vertical-label absolute top-6 right-5 hidden text-[.6rem] font-semibold text-white/70 uppercase sm:block">{s.title}</span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-11">
                <p className="eyebrow" style={{ color: "var(--bronze)" }}>Discipline {s.index}</p>
                <h2 className="font-display mt-3 text-4xl font-medium uppercase sm:text-5xl">{s.title}</h2>
                <p className="font-serif-i mt-2 text-lg" style={{ color: "var(--bronze2)" }}>{s.line}</p>
                <p className="mt-5 leading-relaxed" style={{ color: "var(--muted)" }}>{s.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {s.scope.map((item) => (
                    <li key={item} className="liquid flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium">
                      <Check size={15} className="relative z-10 shrink-0" style={{ color: "var(--green)" }} />
                      <span className="relative z-10">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Magnetic><Link href="/contact" className="btn-liquid btn-bronze">Discuss your {s.title.toLowerCase()} <ArrowRight size={16} /></Link></Magnetic>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div></section>
      <ShadeDivider tone="mist" />
      <section id="process" data-shade="3" className="shade-section scroll-mt-24 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>From idea to handover</p>
            <h2 className="font-display mt-3 text-4xl font-medium uppercase sm:text-5xl">How we work</h2>
          </Reveal>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <Reveal key={step.index} delay={i * .08}>
                <div className="liquid h-full rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-2">
                  <p aria-hidden className="font-giant mega text-shade relative z-10 text-6xl">{step.index}</p>
                  <h3 className="font-display relative z-10 mt-4 text-lg tracking-wide uppercase">{step.title}</h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={.15}>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Every engagement is scoped to your project — a single room, a full home, or architecture, interior and
              landscape together. Share your land and your dream, and the studio will propose the right beginning.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
