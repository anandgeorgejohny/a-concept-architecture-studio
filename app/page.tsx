import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Leaf, Wind, Sun, Play } from "lucide-react";
import { Reveal, EditorialCard, Magnetic, EnquiryForm, InstagramStrip, KineticText, ReelEmbed, Instagram } from "@/components/client";
import { HomeHero, HeroBand } from "@/components/hero";
import { VelocityMarquee, ScrubWords, HorizontalProjects, ShadeDivider } from "@/components/motion";
import { studio, projects, services, processSteps, imagery, proof, mission } from "@/lib/data";

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

export default function Home() {
  const gopura = bySlug("gopura");
  const threshold = bySlug("sebastian-residence");
  const selected = ["olivet-villa", "holiday-home-kenichira", "lvl-7-residence"].map(bySlug);
  return (
    <>
      <HomeHero />
      <ShadeDivider tone="mist" />


      {/* ===== THRESHOLD — architecture first (Concept C editorial plate) ===== */}
      <section id="threshold" data-shade="2" className="shade-section scroll-mt-24" aria-label="Selected work"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>A closer look at the work</p>
          <h2 className="font-mont mt-4 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">Architecture first. <span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>Proof beside it.</span></h2>
        </Reveal>
        <div className="mt-12 grid items-end gap-8 lg:grid-cols-[7fr_5fr]">
          <Reveal>
            <Link href={`/projects/${threshold.slug}`} className="group relative block overflow-hidden rounded-[2rem]" style={{ boxShadow: "var(--shadow)" }} aria-label={`Explore ${threshold.title}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={threshold.image} alt={`${threshold.title} — illustrative architectural imagery`} fill sizes="(max-width:1024px) 100vw, 760px" quality={85} className="editorial-img object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden />
                <span className="chip absolute bottom-5 left-5">Illustrative imagery</span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="caption-rail">
              <p className="text-[.68rem] font-semibold tracking-[.26em] uppercase" style={{ color: "var(--bronze)" }}>{threshold.location} · {threshold.area} · {threshold.category}</p>
              <h3 className="font-mont mt-3 text-3xl font-bold sm:text-4xl">{threshold.title}</h3>
              <p className="font-serif-i mt-3 text-2xl leading-snug" style={{ color: "var(--bronze2)" }}>“{threshold.summary}”</p>
              <p className="mt-4 leading-relaxed" style={{ color: "var(--muted)" }}>Explore the documented project story — then the recognition that followed the studio&apos;s work, each claim linked to its original post.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/projects/${threshold.slug}`} className="btn-liquid btn-bronze">Explore the project <ArrowRight size={15} /></Link>
                <Link href="/projects" className="btn-liquid">All {projects.length} projects <ArrowRight size={15} /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div></section>

      {/* ===== PROOF, EARLY — demonstrated, not listed ===== */}
      <section id="recognition" data-shade="3" className="shade-section scroll-mt-24" aria-label="Recognition"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>Recognition &amp; press</p>
          <h2 className="font-mont mt-4 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
            “Concept to cover.” <span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>Proven, in public.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {proof.map((pr, i) => (
            <Reveal key={pr.title} delay={i * 0.08}>
              <article className="neu group flex h-full flex-col rounded-[1.8rem] p-6">
                <Award size={26} style={{ color: "var(--bronze)" }} />
                <h3 className="font-mont mt-4 text-xl font-bold">{pr.title}</h3>
                <p className="mt-1 text-[.68rem] font-semibold tracking-[.2em] uppercase" style={{ color: "var(--bronze2)" }}>{pr.project}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{pr.text}</p>
                <a href={pr.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 border-t pt-4 text-sm font-semibold" style={{ borderColor: "var(--line)" }}>
                  <Play size={14} /> View original on Instagram <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid items-center gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_auto]" style={{ background: "var(--surface)", border: "1px solid var(--line)", boxShadow: "var(--shadow)" }}>
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>Video testimony — GOPURA, Kochi</p>
            <h3 className="font-mont mt-4 text-3xl leading-tight font-bold sm:text-5xl">Govind Padmasoorya &amp; Gopika Anil,<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>in their own words.</span></h3>
            <p className="mt-5 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
              The actors whose Sobha Marina One apartment became the Vanitha Veedu cover speak about the home we designed for them — then see the cover story and the short bites from the same work.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://www.instagram.com/reel/DIP8gFYy8qH/" target="_blank" rel="noreferrer" className="btn-liquid btn-bronze">Vanitha cover reel <ArrowUpRight size={15} /></a>
              <a href="https://www.instagram.com/reel/DCJwLRnydVX/" target="_blank" rel="noreferrer" className="btn-liquid">Short bites <ArrowUpRight size={15} /></a>
              <Link href="/projects/gopura" className="btn-liquid">Open GOPURA <ArrowRight size={15} /></Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}><ReelEmbed reel="DBlgKZ0yrTn" title="GP & Gopika Anil — video testimony" poster={imagery.glassHouse} /></Reveal>
        </div>
      </div></section>

      <ShadeDivider tone="dark" />
      {/* ===== HENNING-STYLE MISSION SCENE ===== */}
      <section data-shade="4" className="shade-scene relative overflow-hidden text-[#f3ede2]">
        <div className="mx-auto max-w-[100rem] px-5 pt-20 sm:px-8">
          <p className="eyebrow text-white/60">Our ambition</p>
          <h2 aria-hidden className="font-mont mt-6 text-[clamp(3.4rem,13vw,12rem)] leading-[.86] font-extrabold tracking-[-.03em] text-[#d8d4cb] uppercase">
            <span data-scrub-x="-4" className="block"><span style={{ marginRight: ".18em" }}>A</span>Concept</span>
            <span data-scrub-x="4" className="block pl-[12vw] text-white/35">Studio</span>
          </h2>
          <div className="relative z-10 -mt-6 ml-auto max-w-xl lg:-mt-24">
            <Reveal><div className="blob-glass p-9 sm:p-12">
              <p className="font-serif-i text-2xl leading-snug sm:text-[1.7rem]">“{mission}”</p>
              <p className="mt-6 text-[.68rem] font-semibold tracking-[.26em] uppercase text-white/75">Architecture · Interior · Landscape — Wayanad, Kerala</p>
            </div></Reveal>
          </div>
        </div>
        <div className="halftone shade-img-mask relative mt-16 h-[34vh] min-h-[240px]">
          <Image src={imagery.modernHome} alt="" fill sizes="100vw" className="object-cover" />
          <span className="absolute bottom-5 left-5 z-10 text-[.65rem] font-semibold tracking-[.3em] uppercase text-white/85 sm:left-8">Rooted in Wayanad — proven beyond it</span>
        </div>
      </section>

      <ShadeDivider tone="dark" />
      <HeroBand shade="1" />
      <VelocityMarquee shade="2" />

      <ShadeDivider tone="cream" />
      {/* ===== 01 SELECTED WORKS — One line. One home. ===== */}
      <section data-shade="3" className="shade-section"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>01 — Selected Works</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-mont text-5xl leading-[.98] font-bold sm:text-7xl">One line.<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>One home.</span></h2>
            <p className="max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>Residences in the green, apartment interiors in the city, holiday homes, workplaces — every project begins the same way: one clear concept, drawn from the land and the life it will hold.</p>
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <article className="group grid overflow-hidden rounded-[2rem] lg:grid-cols-[42%_58%]" style={{ boxShadow: "var(--shadow)" }}>
            <div className="booking-panel relative flex flex-col justify-between p-8 text-[#171512] sm:p-12">
              <div>
                <p className="text-sm font-semibold tracking-[.3em]" style={{ color: "var(--bronze)" }}>01</p>
                <span aria-hidden className="font-giant text-image-fill block text-[clamp(7rem,16vw,13rem)] leading-[.8]" style={{ ["--fill-img" as string]: `url(${gopura.image})` }}>G</span>
                <h3 className="font-mont mt-4 text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">GOPURA</h3>
                <p className="font-serif-i mt-1 text-2xl" style={{ color: "var(--bronze2)" }}>vibrancy &amp; calm</p>
                <p className="mt-5 max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>Cozy, colorful, elegant and peaceful — for Govind Padmasoorya &amp; Gopika Anil. Later, the cover of Vanitha Veedu.</p>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t pt-6 text-xs" style={{ borderColor: "var(--line)" }}>
                <div><dt className="tracking-[.2em] uppercase" style={{ color: "var(--faint)" }}>Place</dt><dd className="mt-1 font-bold">Marina One, Kochi</dd></div>
                <div><dt className="tracking-[.2em] uppercase" style={{ color: "var(--faint)" }}>Clients</dt><dd className="mt-1 font-bold">GP &amp; Gopika</dd></div>
                <div><dt className="tracking-[.2em] uppercase" style={{ color: "var(--faint)" }}>Proof</dt><dd className="mt-1 font-bold">Vanitha Cover</dd></div>
              </dl>
              <Link href="/projects/gopura" className="btn-liquid btn-bronze mt-8 self-start">Open the project <ArrowRight size={16} /></Link>
            </div>
            <div className="relative min-h-[420px] overflow-hidden bg-black lg:min-h-[640px]">
              <Image src={gopura.image} alt="GOPURA — illustrative interior imagery, not photography of the Sobha Marina One apartment" fill sizes="(max-width:1024px) 100vw, 760px" className="editorial-img object-cover" />
              <span className="chip absolute top-5 right-5">Completed · Illustrative imagery</span>
              <span className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#39c95a] text-white" aria-hidden><ArrowRight size={18} className="rotate-90" /></span>
            </div>
          </article>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {selected.map((p, i) => (<Reveal key={p.slug} delay={i * 0.08}><EditorialCard project={p} index={i} /></Reveal>))}
        </div>
        <Reveal className="mt-12 text-center"><Link href="/projects" className="btn-liquid">All {projects.length} projects in the index <ArrowRight size={16} /></Link></Reveal>
      </div></section>

      <ShadeDivider tone="mist" />
      <HorizontalProjects shade="4" heading={<>The <span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>filmstrip</span></>} />

      <ShadeDivider tone="mist" />
      {/* ===== 02 ABOUT / MISSION ===== */}
      <section data-shade="1" className="shade-section relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>02 — About the Studio · Rooted in Wayanad</p>
            <h2 className="font-mont mt-4 text-4xl leading-[1.04] font-bold uppercase sm:text-6xl">One diagonal line.<br />One clear concept.<br /><span className="font-serif-i font-medium normal-case" style={{ color: "var(--bronze2)" }}>A home that breathes.</span></h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              Every site carries its own climate, slope, and silence. We strip away visual noise to design residences anchored in natural stone, warm timber, and effortless indoor-outdoor flow.
            </p>
            <ScrubWords className="mt-6 max-w-xl leading-relaxed" text={mission} />
            <p className="mt-6 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
              Led by {studio.founder} in Wayanad, A CONCEPT designs climate-responsive residences, boutique holiday homes, and tactile workspaces shaped around monsoon light, local stone, and living terrain.
            </p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {/* Single Accountability: one studio, sketch to handover */}
              {[{ icon: Wind, t: "Site First", d: "We read wind, monsoon runoff, and canopy shadow before drawing a single wall." }, { icon: Leaf, t: "Honest Material", d: "Locally quarried laterite, seasoned teak, and raw lime plaster chosen to weather gracefully." }, { icon: Sun, t: "Quiet Thresholds", d: "Deep eaves and courtyards blur the boundary between sheltered room and open forest." }].map(({ icon: Icon, t, d }) => (
                <div key={t} className="neu rounded-3xl p-5"><Icon size={22} style={{ color: "var(--green)" }} /><p className="font-mont mt-3 font-bold">{t}</p><p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[2rem]" style={{ boxShadow: "var(--shadow)" }}>
              <div className="relative aspect-[4/5] max-h-[720px] w-full">
                <Image src={imagery.wayanadMist} alt="Illustrative mist over green hills, evoking Wayanad at dawn" fill sizes="(max-width:1024px) 100vw, 640px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
                <span data-scrub-x="-6" className="font-giant mega absolute bottom-16 left-5 text-[clamp(3rem,9vw,6.5rem)] text-white/92">WAYANAD</span>
                <p className="absolute bottom-6 left-5 text-sm text-white/85">{studio.founder} · Founder, A CONCEPT Architecture Studio</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ShadeDivider tone="cream" />
      {/* ===== 03 SERVICES ===== */}
      <section data-shade="2" className="shade-section"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>03 — Services</p>
          <h2 className="font-mont mt-4 text-5xl leading-[1] font-bold sm:text-7xl">Three disciplines.<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>Zero compromise.</span></h2>
          <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>Architecture, interior spatial design and landscape &amp; terrain — and renovation, the second life. Single accountability: from first sketch to final handover, one studio guides it all.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.07}>
              <Link href={`/services#${s.slug}`} aria-label={`Explore ${s.title} service`} className="group block overflow-hidden rounded-[1.8rem]" style={{ background: "var(--surface)", border: "1px solid var(--line)", boxShadow: "var(--shadow)" }}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.image} alt={`${s.title} — illustrative imagery`} fill sizes="(max-width:768px) 100vw, 420px" className="editorial-img object-cover" />
                  <span className="absolute top-4 left-4 text-sm font-bold text-white drop-shadow">/ {s.index}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-mont text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{s.line}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--bronze2)" }}>Explore <ArrowRight size={14} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div></section>

      <ShadeDivider tone="cream" />
      {/* ===== 05 PROCESS ===== */}
      <section id="process" data-shade="3" className="shade-section scroll-mt-24"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>05 — Process</p>
          <h2 className="font-mont mt-4 text-5xl leading-[1] font-bold sm:text-7xl">From a line<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>to living.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {processSteps.map((st, i) => (
            <Reveal key={st.index} delay={i * 0.06}>
              <div className="neu h-full rounded-[1.8rem] p-7">
                <p className="font-giant text-5xl" style={{ color: "var(--bronze)" }}>{st.index}</p>
                <h3 className="font-mont mt-4 text-xl font-bold">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{st.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div></section>

      <ShadeDivider tone="mist" />
      {/* ===== 06 STORIES ===== */}
      <section id="journal" data-shade="4" className="shade-section scroll-mt-24"><div className="mx-auto max-w-7xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-28">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>06 — Stories &amp; site diary</p>
          <h2 className="font-mont mt-4 text-5xl leading-[1] font-bold sm:text-7xl">Stories from<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>the site.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { k: "Stories", t: "Concept to Cover — the GOPURA journey", d: "How a cozy, colorful Kochi apartment travelled from first sketch to the cover of Vanitha Veedu.", href: "/projects/gopura", img: imagery.glassHouse },
            { k: "Site Diary", t: "Homes rising in the green", d: "Live updates from our Wayanad sites — Dharan at Kenichira, LVL 7's courtyard, Dawn Meadow.", href: "/projects/dharan-villa", img: imagery.modernHome },
            { k: "Material Notes", t: "Choices that shape character", d: "Laterite, timber, tile — notes from our material-selection table and the homes they shaped.", href: "/studio", img: imagery.palmHome },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08}>
              <Link href={c.href} className="group block overflow-hidden rounded-[1.8rem]" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                <div className="relative aspect-[16/10] overflow-hidden"><Image src={c.img} alt="" fill sizes="(max-width:768px) 100vw, 420px" className="editorial-img object-cover" /></div>
                <div className="p-6"><p className="eyebrow" style={{ color: "var(--bronze)" }}>{c.k}</p><h3 className="font-mont mt-3 text-xl leading-snug font-bold">{c.t}</h3><p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{c.d}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--bronze2)" }}>Read the story <ArrowRight size={14} /></span></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--muted)" }}>These stories open the real project and studio pages — there is no separate article archive. Day-to-day site updates live on the studio Instagram below.</p>
        <div className="mt-8"><InstagramStrip /></div>
      </div></section>

      <ShadeDivider tone="dark" />
      {/* ===== CTA / ENQUIRY ===== */}
      <section data-shade="1" className="shade-scene relative overflow-hidden text-[#f3ede2]">
        <Image src={imagery.heroNight} alt="" fill sizes="100vw" className="shade-img-mask object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-[#e2c298]">Start a project</p>
            <h2 className="font-mont mt-4 text-5xl leading-[1.02] font-bold sm:text-7xl">Have a plot<br />in the green?<br /><span className="font-serif-i font-medium text-[#e2c298]">Let&apos;s draw the line.</span></h2>
            <p className="mt-6 max-w-md leading-relaxed text-white/82">Share your site location, approximate plot area, and vision. Our principal architect reviews every inquiry directly — {studio.founder} and the studio read each one personally.</p>
            <a href={studio.instagram} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#e2c298]"><Instagram size={16} /> {studio.instagramHandle}</a>
          </Reveal>
          <Reveal delay={0.12}><div className="liquid liquid-strong rounded-[2rem] p-6 text-white sm:p-8"><EnquiryForm compact /></div></Reveal>
        </div>
        <div aria-hidden className="pointer-events-none relative overflow-hidden text-center select-none">
          <KineticText text="BEGIN" className="font-giant mega block translate-y-[.28em] text-[clamp(5rem,22vw,20rem)] text-white/14" />
        </div>
      </section>
    </>
  );
}
