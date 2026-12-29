import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Wind, Leaf, Sun, Compass } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, Counter, InstagramStrip, LogoMark, Instagram } from "@/components/client";
import { ShadeDivider } from "@/components/motion";
import { studio, stats, imagery } from "@/lib/data";
export const metadata: Metadata = {
  title: "The Studio",
  description: "A CONCEPT Architecture Studio — founded by Ar. Amal Benny, rooted in Wayanad, Kerala. Architecture, Interior, Landscape.",
  alternates: { canonical: "/studio" },
};
export default function StudioPage() {
  return (
    <>
      <PageHero eyebrow="The studio" title="Rooted in" accent="green of Wayanad"
        text="A CONCEPT Architecture Studio is a young Kerala practice with an old soul — designing homes, interiors and landscapes that listen to land, breeze and light before they say anything at all."
        image={imagery.farmhouse} alt="FarmHouse by A CONCEPT over green Wayanad terrain" />

      <ShadeDivider tone="cream" />
      <section data-shade="2" className="shade-scene relative overflow-hidden" style={{ color: "#141414", ["--scene" as string]: "#e8e6e0" }} aria-label="Studio composition">
        <div className="grid lg:grid-cols-2">
          <div className="relative flex min-h-[70svh] flex-col justify-between overflow-hidden p-6 sm:p-10">
            <div className="flex flex-wrap gap-2">{["Our Story","Founder","Philosophy","Recognition"].map(x=><span key={x} className="rounded-full border border-black/35 px-4 py-2 text-[.65rem] font-semibold tracking-[.2em] uppercase">{x}</span>)}</div>
            <div aria-hidden className="relative select-none">
              <span className="font-serif-i block text-[clamp(4.5rem,13vw,11rem)] leading-[.82] font-semibold tracking-[-.02em]"><span style={{ marginRight: ".18em" }}>A</span>CONCEPT</span>
              <span className="font-serif-i block pl-[18%] text-[clamp(3.4rem,10vw,8.5rem)] leading-[.85] text-black/55">STUDIO</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-black/65">Architecture · Interior · Landscape · Renovation — composed as one thought from Wayanad, Kerala, by {studio.founder}.</p>
          </div>
          <div className="relative min-h-[70svh] overflow-hidden bg-[#111]">
            <Image src={imagery.conceptSheela} alt="Concept design by A CONCEPT Architecture Studio" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <span className="ember-circle top-[12%] left-[8%] h-56 w-56" aria-hidden />
            <span className="ember-circle right-[10%] bottom-[16%] h-80 w-80" style={{ animationDelay: "-4s" }} aria-hidden />
            <span aria-hidden className="absolute top-0 left-[38%] h-full w-px rotate-[24deg] bg-white/45" />
            <p className="font-serif-i absolute bottom-8 left-8 max-w-xs text-2xl text-[#f5f1e8]">“Let&apos;s begin with A Concept!”</p>
          </div>
        </div>
      </section>

      <ShadeDivider tone="mist" />
      <section data-shade="3" className="shade-section" style={{ ["--shade-prev" as string]: "#e8e6e0" }}><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" style={{ boxShadow: "var(--shadow)" }}>
              <Image src={imagery.founderGopura} alt="Founder Ar. Amal Benny with Govind Padmasoorya and Gopika Anil at GOPURA, Kochi" fill sizes="(max-width:1024px) 92vw, 46vw" quality={82} className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 text-[#f3ede2]">
                <p className="eyebrow text-[#e2c298]">Founder</p>
                <p className="font-display mt-2 text-4xl font-medium tracking-wide uppercase">{studio.founder}</p>
                <a href={studio.founderInstagram} target="_blank" rel="noreferrer" className="liquid mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-white">
                  <Instagram size={15} /> @ar.amal_benny
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={.12}>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>Begin with A Concept</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] font-medium uppercase sm:text-5xl">
              One idea, drawn honestly,<br /><span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>carried all the way home</span>
            </h2>
            <p className="mt-6 leading-relaxed" style={{ color: "var(--muted)" }}>
              The studio&apos;s name is its method. Before plans, before materials, before budgets — there is
              A Concept: a single clear idea drawn from your land and the life you want to live on it.
              Architecture, interior and landscape then grow from that idea together, so the finished
              home feels inevitable — as if it could only ever have been this way.
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: "var(--muted)" }}>
              Work is rooted in Wayanad — Sulthan Bathery, Kenichira, Nadavayal, Mananthavady — and has
              travelled to Kochi, where the Vinu &amp; Nisha Residence was featured by Volume Zero magazine.
              In Wayanad, the studio designed the N Kreatives creative workspace and podcast studio,
              inaugurated with Kerala Agriculture Minister Shri T. Siddique present.
            </p>
            <div className="liquid mt-8 grid grid-cols-2 gap-2 rounded-[1.6rem] p-3 text-center sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="relative z-10 px-2 py-4">
                  <p className="font-display text-3xl font-medium"><Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} /></p>
                  <p className="mt-1 text-[.6rem] tracking-[.16em] uppercase" style={{ color: "var(--faint)" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[{ icon: Wind, t: "Breeze first", d: "Homes planned so Kerala air moves through them — comfort before machinery." },
            { icon: Leaf, t: "Rooted in green", d: "Landscape is a room, not a leftover. Gardens, courtyards and shade are designed, not added." },
            { icon: Sun, t: "Light, composed", d: "Deep shade, soft daylight, warm evenings — light treated as a building material." },
            { icon: Compass, t: "Place-led", d: "Every site in Wayanad and beyond gets its own concept. No copy-paste homes." }].map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * .08}>
              <div className="neu h-full rounded-[1.6rem] p-6 transition-transform duration-500 hover:-translate-y-2">
                <Icon size={26} style={{ color: "var(--green)" }} />
                <h3 className="font-display mt-4 text-lg tracking-wide uppercase">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="liquid relative mt-20 overflow-hidden rounded-[2rem] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-8 -bottom-14 opacity-[.06]" aria-hidden><LogoMark size={280} /></div>
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="font-serif-i text-2xl leading-snug sm:text-3xl">
                  “Designed for the breeze, the green, and the gentle rhythm of slow living.”
                </p>
                <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>— the studio on the Sebastian Residence, Sulthan Bathery. It could describe every A CONCEPT home.</p>
              </div>
              <div className="lg:text-right">
                <Link href="/contact" className="btn-liquid btn-bronze">Start your concept <ArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-20">
          <Reveal><p className="eyebrow" style={{ color: "var(--bronze)" }}>Concept studies</p>
          <h2 className="font-display mt-3 text-3xl font-medium uppercase sm:text-4xl">Where every home begins — <span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>the concept</span></h2></Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {[{ img: imagery.conceptPhillip, t: "Concept for Mr. Phillip" }, { img: imagery.conceptSheela, t: "Concept for Ms. Sheela" }, { img: imagery.concept1, t: "Concept study" }, { img: imagery.concept2, t: "Concept study — aerial" }].map((c, i) => (
              <Reveal key={c.t + i} delay={i * .07}><figure className="group relative aspect-[16/10] overflow-hidden rounded-[1.6rem]" style={{ boxShadow: "var(--shadow)" }}>
                <Image src={c.img} alt={`${c.t} by A CONCEPT Architecture Studio`} fill sizes="(max-width:768px) 92vw, 46vw" className="editorial-img object-cover" />
                <figcaption className="chip absolute bottom-4 left-4">{c.t}</figcaption>
              </figure></Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <h2 className="font-display text-3xl font-medium uppercase sm:text-4xl">From {studio.instagramHandle}</h2>
              <a href={studio.instagram} target="_blank" rel="noreferrer" className="btn-liquid"><Instagram size={16} /> Follow along</a>
            </div>
          </Reveal>
          <InstagramStrip />
        </div>
      </div></section>
    </>
  );
}
