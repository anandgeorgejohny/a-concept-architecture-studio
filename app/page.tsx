import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Play, Quote, Building2, Armchair, Trees, Hammer, Phone, Mail } from "lucide-react";
import { Reveal, Magnetic, EnquiryForm, InstagramStrip, KineticText, ReelEmbed, Instagram, LocalVideo, AmbientVideo } from "@/components/client";
import { HomeHero, HeroBand } from "@/components/hero";
import { SplitSeam, GlassNature, DayNight } from "@/components/scenes";
import { VelocityMarquee, ScrubWords, HorizontalProjects, ShadeDivider } from "@/components/motion";
import { studio, projects, services, processSteps, imagery, proof, mission } from "@/lib/data";

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

export default function Home() {
  const gopura = bySlug("gopura");
  const threshold = bySlug("sebastian-residence");
  const selected = ["olivet-villa", "sebastian-residence", "resort-wayanad", "unique-inn"].map(bySlug);
  const serviceIcons = [Building2, Armchair, Trees, Hammer];
  return (
    <>
      <HomeHero />
      <ShadeDivider tone="mist" />


      {/* ===== THRESHOLD — architecture first (Concept C editorial plate) ===== */}
      <section id="threshold" data-shade="2" className="shade-section scroll-mt-24" aria-label="Selected work"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>A closer look at the work</p>
          <h2 className="font-condensed mt-4 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">Architecture first. <span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>Proof beside it.</span></h2>
        </Reveal>
        <Reveal delay={0.08}><ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Studio highlights">
          {["Vanitha Veedu magazine cover — GOPURA, Kochi", `${projects.length} featured projects, Wayanad to Kochi`, "Rooted in Wayanad, Kerala"].map((t) => (
            <li key={t} className="rounded-full px-4 py-2 text-[.78rem] font-semibold" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>{t}</li>
          ))}
        </ul></Reveal>
        <div className="mt-12 grid items-end gap-8 lg:grid-cols-[7fr_5fr]">
          <Reveal>
            <Link href={`/projects/${threshold.slug}`} className="group relative block overflow-hidden rounded-[2rem]" style={{ boxShadow: "var(--shadow)" }} aria-label={`Explore ${threshold.title}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={threshold.image} alt={`${threshold.title} — studio project imagery`} fill sizes="(max-width:1024px) 100vw, 760px" quality={85} className="editorial-img object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden />
                <span className="chip absolute bottom-5 left-5">Studio imagery · Sebastian Residence</span>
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
              <Link href="#day-night" className="group relative mt-8 block overflow-hidden rounded-[1.4rem]" aria-label="Stone and Timber Residence design render — drag day to night">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image src={imagery.houseBDay} alt="Stone & Timber Residence — studio design render in daylight" fill sizes="(max-width:1024px) 100vw, 480px" className="hero-layer layer-day editorial-img object-cover" />
                  <Image src={imagery.houseBNight} alt="" aria-hidden fill sizes="(max-width:1024px) 100vw, 480px" className="hero-layer layer-night editorial-img object-cover" />
                  <span className="chip absolute bottom-4 left-4">Design render · Day / Night — drag the seam</span>
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </div></section>

      {/* ===== PROOF, EARLY — demonstrated, not listed ===== */}
      <section id="recognition" data-shade="3" className="shade-section scroll-mt-24" aria-label="Recognition"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>Recognition &amp; press</p>
          <h2 className="font-condensed mt-4 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
            “Concept to cover.” <span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>Proven, in public.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {proof.map((pr, i) => (
            <Reveal key={pr.title} delay={i * 0.08}>
              <article className="neu group flex h-full flex-col rounded-[1.8rem] p-6">
                {i === 0 ? <div className="relative mb-5 aspect-[3/4] overflow-hidden rounded-2xl"><Image src={imagery.vanithaCover} alt="Vanitha Veedu magazine cover featuring GOPURA" fill sizes="300px" className="object-cover" /></div>
                : i === 1 ? <div className="relative mb-5 aspect-[3/4] overflow-hidden rounded-2xl"><Image src={imagery.founderGopura} alt="Founder Ar. Amal Benny with Govind Padmasoorya and Gopika Anil at GOPURA" fill sizes="300px" className="object-cover" /></div>
                : <Award size={26} style={{ color: "var(--bronze)" }} />}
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
            <Quote size={34} style={{ color: "var(--bronze)" }} aria-hidden />
            <p className="eyebrow mt-4" style={{ color: "var(--bronze)" }}>Video testimony — GOPURA, Kochi · Trusted in homes &amp; workplaces alike</p>
            <h3 className="font-mont mt-4 text-3xl leading-tight font-bold sm:text-5xl">Govind Padmasoorya &amp; Gopika Anil,<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>in their own words.</span></h3>
            <p className="mt-5 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
              The actors whose Sobha Marina One apartment became the Vanitha Veedu cover speak about the home we designed for them — then see the cover story and the short bites from the same work.
            </p>
            <p className="mt-4 text-sm font-semibold">Govind Padmasoorya &amp; Gopika Anil <span className="font-normal" style={{ color: "var(--muted)" }}>· GOPURA, Sobha Marina One, Kochi — watch the testimony, no rating invented.</span></p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://www.instagram.com/reel/DIP8gFYy8qH/" target="_blank" rel="noreferrer" className="btn-liquid btn-bronze">Vanitha cover reel <ArrowUpRight size={15} /></a>
              <a href="https://www.instagram.com/reel/DCJwLRnydVX/" target="_blank" rel="noreferrer" className="btn-liquid">Short bites <ArrowUpRight size={15} /></a>
              <Link href="/projects/gopura" className="btn-liquid">Open GOPURA <ArrowRight size={15} /></Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}><div className="flex flex-col items-center gap-5"><LocalVideo wide src={imagery.testimonialVideo} poster="/media/real-gopura.webp" title="GP & Gopika Anil — video testimony" /><ReelEmbed reel="DBlgKZ0yrTn" title="GP & Gopika Anil — testimony on Instagram" poster={imagery.founderGopura} /></div></Reveal>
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
          <AmbientVideo src="/media/real-olivet-film.mp4" poster="/media/real-olivet-2.webp" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute bottom-5 left-5 z-10 text-[.65rem] font-semibold tracking-[.3em] uppercase text-white/85 sm:left-8">Rooted in Wayanad — proven beyond it</span>
        </div>
      </section>

      <ShadeDivider tone="dark" />
      <HeroBand shade="1" />
      <VelocityMarquee shade="2" />

      <ShadeDivider tone="dark" />
      <SplitSeam />
      <DayNight />
      <ShadeDivider tone="cream" />
      {/* ===== 01 SELECTED WORKS — One line. One home. ===== */}
      <section data-shade="3" className="shade-section"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="forma-label">
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>01 — Selected Work</p>
            <Link href="/projects" className="inline-flex shrink-0 items-center gap-2 text-[.68rem] font-semibold tracking-[.24em] uppercase" style={{ color: "var(--bronze2)" }}>Explore all projects <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-condensed text-5xl leading-[.98] sm:text-7xl">Spaces that speak<br /><span className="font-serif-i font-medium normal-case" style={{ color: "var(--bronze2)" }}>our design language.</span></h2>
            <p className="max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>One line. One home. Residences in the green, apartment interiors in the city, holiday homes, workplaces — every project begins the same way: one clear concept, drawn from the land and the life it will hold.</p>
          </div>
        </Reveal>
        {/* AAKRITI 4-card row, FORMA numbering */}
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {selected.map((pr, i) => (
            <Reveal key={pr.slug} delay={i * 0.07}>
              <Link href={`/projects/${pr.slug}`} className="group block" aria-label={`View ${pr.title}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem]" style={{ boxShadow: "var(--shadow)" }}>
                  <Image src={pr.image} alt={pr.real ? `${pr.title} — studio project imagery` : `${pr.title} — illustrative architectural imagery`} fill sizes="(max-width:768px) 100vw, 340px" className="editorial-img object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden />
                  {pr.status && <span className="chip absolute top-3 left-3">{pr.status}</span>}
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[.24em]" style={{ color: "var(--bronze)" }}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-condensed mt-1.5 text-2xl leading-tight">{pr.title}</h3>
                <p className="mt-1 text-[.68rem] font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>{pr.location ?? "Kerala"}{pr.area ? ` · ${pr.area}` : ""} · {pr.category}</p>
                <span className="mt-3 flex items-center justify-between border-t pt-3 text-[.68rem] font-semibold tracking-[.24em] uppercase" style={{ borderColor: "var(--line)", color: "var(--bronze2)" }}>View Project <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20">
          <div className="forma-label"><p className="eyebrow" style={{ color: "var(--bronze)" }}>Featured Project</p></div>
        </Reveal>
        <Reveal className="mt-12">
          <article className="group grid overflow-hidden rounded-[2rem] lg:grid-cols-[42%_58%]" style={{ boxShadow: "var(--shadow)" }}>
            <div className="booking-panel relative flex flex-col justify-between p-8 text-[#171512] sm:p-12">
              <div>
                <p className="text-sm font-semibold tracking-[.3em]" style={{ color: "var(--bronze)" }}>01</p>
                <span aria-hidden className="font-giant text-image-fill block text-[clamp(7rem,16vw,13rem)] leading-[.8]" style={{ ["--fill-img" as string]: `url(${gopura.image})` }}>G</span>
                <h3 className="font-condensed mt-4 text-4xl tracking-tight sm:text-5xl">GOPURA — modern living,<br />timeless elegance.</h3>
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
              <Image src={gopura.image} alt="GOPURA — studio imagery of the Sobha Marina One apartment interior" fill sizes="(max-width:1024px) 100vw, 760px" className="editorial-img object-cover" />
              <span className="chip absolute top-5 right-5">Completed · Studio imagery</span>
              <span className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#39c95a] text-white" aria-hidden><ArrowRight size={18} className="rotate-90" /></span>
            </div>
          </article>
        </Reveal>
      </div></section>

      <ShadeDivider tone="mist" />
      <HorizontalProjects shade="4" heading={<>The <span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>filmstrip</span></>} />

      <ShadeDivider tone="mist" />
      {/* ===== 02 ABOUT / MISSION ===== */}
      <section data-shade="1" className="shade-section relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>02 — About the Studio · Rooted in Wayanad</p>
            <h2 className="font-condensed mt-4 text-4xl leading-[1.04] sm:text-6xl">Inspired by purpose.<br /><span className="font-serif-i font-medium normal-case" style={{ color: "var(--bronze2)" }}>Driven by detail.</span></h2>
            <p className="font-condensed mt-4 text-lg tracking-wide" style={{ color: "var(--muted)" }}>One diagonal line. One clear concept. A home that breathes.</p>
            <p className="mt-7 max-w-xl text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              Every site carries its own climate, slope, and silence. We strip away visual noise to design residences anchored in natural stone, warm timber, and effortless indoor-outdoor flow.
            </p>
            <ScrubWords className="mt-6 max-w-xl leading-relaxed" text={mission} />
            <p className="mt-6 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
              Led by {studio.founder} in Wayanad, A CONCEPT designs climate-responsive residences, boutique holiday homes, and tactile workspaces shaped around monsoon light, local stone, and living terrain.
            </p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {/* Single Accountability: one studio, sketch to handover */}
              {[{ icon: Building2, t: "Client First", d: "Spaces that respond to the needs of people and the environment — wind, monsoon and canopy read before a single wall." }, { icon: Trees, t: "Timeless Design", d: "Honest material — laterite, seasoned teak, raw lime plaster — chosen to weather gracefully, never to date." }, { icon: Hammer, t: "End-to-End Expertise", d: "Single accountability from first sketch to final handover: architecture, interior and landscape, one hand." }].map(({ icon: Icon, t, d }) => (
                <div key={t} className="neu rounded-3xl p-5"><Icon size={22} style={{ color: "var(--green)" }} /><p className="font-mont mt-3 font-bold">{t}</p><p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p></div>
              ))}
            </div>
            <Link href="/studio" className="btn-liquid mt-8">More About Us <ArrowRight size={15} /></Link>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[2rem]" style={{ boxShadow: "var(--shadow)" }}>
              <div className="relative aspect-[4/5] max-h-[720px] w-full">
                <Image src={imagery.houseADay} alt="Timber Gable Residence — studio design render in daylight" fill sizes="(max-width:1024px) 100vw, 640px" className="hero-layer layer-day object-cover" />
                <Image src={imagery.houseANight} alt="" aria-hidden fill sizes="(max-width:1024px) 100vw, 640px" className="hero-layer layer-night object-cover" />
                <span className="chip absolute top-5 left-5">Design render · Day / Night</span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
                <span data-scrub-x="-6" className="font-giant mega absolute bottom-16 left-5 text-[clamp(3rem,9vw,6.5rem)] text-white/92">WAYANAD</span>
                <p className="absolute bottom-6 left-5 text-sm text-white/85">{studio.founder} · Founder, A CONCEPT Architecture Studio</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ShadeDivider tone="dark" />
      <GlassNature />
      <ShadeDivider tone="cream" />
      {/* ===== 03 SERVICES ===== */}
      <section data-shade="2" className="shade-section"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>03 — Services</p>
          <h2 className="font-condensed mt-4 text-5xl leading-[1] sm:text-7xl">Complete design solutions<br /><span className="font-serif-i font-medium normal-case" style={{ color: "var(--bronze2)" }}>for every space.</span></h2>
          <p className="mt-4 text-sm" style={{ color: "var(--muted)" }}>Architecture, interior spatial design and landscape &amp; terrain — and renovation, the second life. Single accountability: from first sketch to final handover, one studio guides it all.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((sv, i) => { const Icon = serviceIcons[i]; const simg = [
            { day: imagery.houseBDay, night: imagery.houseBNight, alt: "Stone & Timber Residence design render" },
            { day: imagery.houseADay, night: imagery.houseANight, alt: "Timber Gable Residence design render" },
            { day: imagery.houseCDay, night: imagery.houseCNight, alt: "Brick & Tile Residence design render" },
            { day: "/media/real-olivet-2.webp", night: "/media/real-olivet-2.webp", alt: "Olivet Villa studio imagery" },
          ][i]; return (
            <Reveal key={sv.slug} delay={i * 0.07}>
              <Link href={`/services#${sv.slug}`} aria-label={`Explore ${sv.title} service`} className="service-glass group flex min-h-[340px] flex-col overflow-hidden rounded-[1.6rem] p-7">
                <div className="relative -mx-7 -mt-7 mb-7 aspect-[16/9] overflow-hidden">
                  <Image src={simg.day} alt={`${simg.alt} in daylight`} fill sizes="(max-width:768px) 100vw, 340px" className="hero-layer layer-day editorial-img object-cover" />
                  <Image src={simg.night} alt="" aria-hidden fill sizes="(max-width:768px) 100vw, 340px" className="hero-layer layer-night editorial-img object-cover" />
                </div>
                <div className="flex items-start justify-between">
                  <Icon size={30} strokeWidth={1.4} style={{ color: "var(--bronze2)" }} aria-hidden />
                  <span className="text-xs font-semibold tracking-[.24em]" style={{ color: "var(--faint)" }}>/ {sv.index}</span>
                </div>
                <h3 className="font-condensed mt-10 text-[1.65rem] leading-tight">{sv.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{sv.line}</p>
                <span className="svc-arrow mt-8 flex h-11 w-11 items-center justify-center rounded-full border" style={{ borderColor: "var(--line)", color: "var(--bronze2)" }} aria-hidden><ArrowUpRight size={17} /></span>
              </Link>
            </Reveal>
          ); })}
        </div>
      </div></section>

      <ShadeDivider tone="cream" />
      {/* ===== 05 PROCESS ===== */}
      <section id="process" data-shade="3" className="shade-section scroll-mt-24"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>05 — Process</p>
          <h2 className="font-condensed mt-4 text-5xl leading-[1] font-bold sm:text-7xl">From a line<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>to living.</span></h2>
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
          <h2 className="font-condensed mt-4 text-5xl leading-[1] font-bold sm:text-7xl">Stories from<br /><span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>the site.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { k: "Stories", t: "Concept to Cover — the GOPURA journey", d: "How a cozy, colorful Kochi apartment travelled from first sketch to the cover of Vanitha Veedu.", href: "/projects/gopura", img: imagery.vanithaCover, imgNight: imagery.vanithaCover },
            { k: "Site Diary", t: "Homes rising in the green", d: "Live updates from our sites — FarmHouse, Resort Wayanad, Unique Inn and homes rising in the green.", href: "/projects/farmhouse", img: imagery.farmhouse, imgNight: imagery.farmhouse },
            { k: "Material Notes", t: "Choices that shape character", d: "Laterite, timber, tile — notes from our material-selection table and the homes they shaped.", href: "/studio", img: imagery.houseCDay, imgNight: imagery.houseCNight },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08}>
              <Link href={c.href} className="group block overflow-hidden rounded-[1.8rem]" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                <div className="relative aspect-[16/10] overflow-hidden"><Image src={c.img} alt="" fill sizes="(max-width:768px) 100vw, 420px" className="hero-layer layer-day editorial-img object-cover" /><Image src={c.imgNight} alt="" aria-hidden fill sizes="(max-width:768px) 100vw, 420px" className="hero-layer layer-night editorial-img object-cover" /></div>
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
        <Image src={imagery.houseADay} alt="" aria-hidden fill sizes="100vw" className="hero-layer layer-day shade-img-mask object-cover opacity-45" />
        <Image src={imagery.houseANight} alt="" aria-hidden fill sizes="100vw" className="hero-layer layer-night shade-img-mask object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-[#e2c298]">Ready to create? · Have a plot in the green?</p>
            <h2 className="font-condensed mt-4 text-6xl leading-[.98] sm:text-8xl">Let&apos;s build<br />something<br />timeless.</h2>
            <p className="font-serif-i mt-5 text-2xl text-[#e2c298]">Let&apos;s create something extraordinary together — let&apos;s draw the line.</p>
            <p className="mt-5 max-w-md leading-relaxed text-white/82">Share your site location, approximate plot area, and vision. {studio.founder} and the studio read each inquiry personally.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-outline">Start a Project <ArrowRight size={15} /></Link>
              <a href={`${studio.whatsapp}?text=${encodeURIComponent("Hello A CONCEPT, I'd like to book a consultation.")}`} target="_blank" rel="noreferrer" className="btn-liquid !bg-[#f5f1e8] !text-[#141210]">Book Consultation <ArrowUpRight size={15} /></a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              <a href={studio.phoneHref} className="inline-flex items-center gap-2 hover:text-white"><Phone size={15} className="text-[#e2c298]" />{studio.phoneDisplay}</a>
              <a href={`mailto:${studio.email}`} className="inline-flex items-center gap-2 hover:text-white"><Mail size={15} className="text-[#e2c298]" />{studio.email}</a>
              <a href={studio.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#e2c298]"><Instagram size={15} /> {studio.instagramHandle}</a>
            </div>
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
