import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ArrowDown, Compass, Leaf, Wind, Sun } from "lucide-react";
import { HeroVideo, Reveal, TiltCard, ProjectCarousel, Counter, Magnetic, EnquiryForm, InstagramStrip, LogoMark, Instagram, KineticText, HeroFx } from "@/components/client";
import { studio, projects, services, processSteps, stats, imagery } from "@/lib/data";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const sebastian = projects.find((p) => p.slug === "sebastian-residence")!;
  return (
    <>
      {/* ============ HERO — v2 typographic poster (Zaha composition x Bauvorhaben stripes x TERRA script) ============ */}
      <section className="grain vignette relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
        <HeroFx className="relative flex min-h-[100svh] flex-col">
          <div className="absolute inset-0"><HeroVideo /></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-[#0b0b0b]" />
          <div className="glass-stripes" aria-hidden />
          <div className="beam absolute inset-0" aria-hidden
            style={{ transform: "translateX(calc((var(--mx, .5) - .5) * 60px))", transition: "transform 1s cubic-bezier(.22,1,.36,1)" }} />
          {/* corner meta */}
          <div className="relative z-[2] mx-auto flex w-full max-w-[100rem] items-start justify-between gap-4 px-5 pt-28 text-[.62rem] font-semibold tracking-[.32em] uppercase text-white/70 sm:px-8 sm:pt-32">
            <span>Architecture · Interior · Landscape</span>
            <span className="hidden md:block">Founded by {studio.founder}</span>
            <span className="text-right">Wayanad · Kerala · India</span>
          </div>
          {/* giant image-filled name */}
          <div className="relative z-[2] px-2 pt-6 sm:px-4">
            <h1 className="sr-only">A CONCEPT Architecture Studio — Let&apos;s begin with A Concept!</h1>
            <div aria-hidden className="relative text-center select-none">
              <KineticText text="A CONCEPT" delay={.15}
                className="font-giant mega text-image-fill block text-[clamp(3.2rem,17.6vw,19rem)]"
                style={{ ["--fill-img" as string]: `url(${imagery.heroPoster})` }} />
              <span className="font-script absolute right-[4%] -bottom-[.32em] rotate-[-4deg] text-[clamp(2.6rem,8vw,7.5rem)] leading-none text-[#e2c298] drop-shadow-[0_6px_24px_rgba(0,0,0,.65)]">
                wayanad
              </span>
            </div>
          </div>
          {/* poster bottom: statement left, stacked headline right */}
          <div className="relative z-[2] mx-auto grid w-full max-w-[100rem] flex-1 items-end gap-8 px-5 pt-14 pb-8 sm:px-8 lg:grid-cols-2">
            <Reveal delay={.25}>
              <p className="max-w-md text-base leading-relaxed text-white/88 sm:text-lg">
                “Architecture is not decoration. It is the way a family wakes to light,
                breathes with the breeze, and lives slowly with the green.”
              </p>
              <p className="mt-3 text-xs tracking-[.28em] uppercase text-white/60">The A CONCEPT idea — homes rooted in Wayanad</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic><Link href="/projects" className="btn-liquid btn-bronze">Explore projects <ArrowRight size={17} /></Link></Magnetic>
                <Magnetic><Link href="/contact" className="btn-liquid text-white">Start your concept <ArrowUpRight size={17} /></Link></Magnetic>
              </div>
            </Reveal>
            <Reveal delay={.35} className="lg:text-right">
              <p aria-hidden className="font-giant mega text-[clamp(2.9rem,8.5vw,7.6rem)] text-[#f3ede2]">
                Let&apos;s begin<br />
                <span className="text-outline-cream">with A</span><br />
                <span className="text-shade">Concept.</span>
              </p>
            </Reveal>
          </div>
          {/* honest stat row, thin dividers */}
          <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 sm:px-8">
            <div className="stat-row grid grid-cols-2 border-t border-white/20 lg:grid-cols-4">
              {stats.map((st) => (
                <div key={st.label} className="px-4 py-5 first:pl-0 sm:px-6">
                  <p className="font-giant text-4xl sm:text-5xl"><Counter value={st.value} suffix={st.suffix} decimals={st.decimals || 0} /></p>
                  <p className="mt-1 text-[.62rem] tracking-[.22em] uppercase text-white/65">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
          {/* project index row */}
          <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 pb-9 sm:px-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-[.68rem] tracking-[.18em] uppercase lg:grid-cols-4">
              {projects.slice(0, 4).map((pr, i) => (
                <Link key={pr.slug} href={`/projects/${pr.slug}`} className="group flex items-baseline gap-3 text-white/70 transition hover:text-white">
                  <span className="text-[#c49a6c]">0{i + 1}</span>
                  <span>{pr.title}<span className="block text-white/45 normal-case tracking-normal">{pr.location || pr.category}</span></span>
                  <ArrowUpRight size={13} className="ml-auto shrink-0 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-2 text-[.62rem] tracking-[.3em] uppercase text-white/50">
              <ArrowDown size={13} className="animate-bounce" /> Scroll — <Instagram size={13} /> {studio.instagramHandle}
            </p>
          </div>
        </HeroFx>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="overflow-hidden py-5" style={{ borderBlock: "1px solid var(--line)", background: "var(--bg2)" }} aria-hidden>
        <div className="marquee-track flex w-max items-center gap-8 pr-8">
          {[0, 1].map((n) => (
            <div key={n} className="flex items-center gap-8">
              {["Architecture", "Interior", "Landscape", "Wayanad", "Slow Living", "Begin with A"].map((w) => (
                <span key={w} className="flex items-center gap-8">
                  <span className="font-display text-2xl font-medium tracking-[.14em] uppercase sm:text-3xl">{w}</span>
                  <LogoMark size={22} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ MANIFESTO ============ */}
      <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>The studio idea</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] font-medium uppercase sm:text-6xl">
              One diagonal line.<br />
              <span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>One clear concept.</span><br />
              A home that breathes.
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              Our mark is a single diagonal cutting a square — the simplest possible idea, drawn with intent.
              Every A CONCEPT project works the same way: begin with one honest concept drawn from your land,
              then let architecture, interior and landscape grow from it together. No decoration for its own sake.
              Just light, air, green and proportion, composed for Kerala life.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-3">
              {[{ icon: Wind, t: "Breeze first", d: "Planned for cross-ventilation" },
                { icon: Leaf, t: "Rooted in green", d: "Landscape as a room" },
                { icon: Sun, t: "Light, composed", d: "Shade where it matters" }].map(({ icon: Icon, t, d }) => (
                <div key={t} className="neu rounded-3xl p-4 sm:p-5">
                  <Icon size={22} style={{ color: "var(--green)" }} />
                  <p className="font-display mt-3 text-sm tracking-wide uppercase sm:text-base">{t}</p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={.15}>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0b0b0b] px-6 pt-8 pb-24 text-[#f3ede2]" style={{ boxShadow: "var(--shadow)" }}>
              <div className="beam absolute inset-0" aria-hidden />
              <p className="eyebrow relative text-[#e2c298]">The mark</p>
              <div aria-hidden className="relative text-center select-none">
                <KineticText text="A" className="font-giant mega text-image-fill block text-[clamp(13rem,42vw,26rem)]"
                  style={{ ["--fill-img" as string]: `url(${imagery.forest})` }} />
                <span className="font-script absolute right-[6%] bottom-[2%] rotate-[-4deg] text-6xl text-[#e2c298] drop-shadow-[0_6px_20px_rgba(0,0,0,.7)]">slow living</span>
              </div>
              <div className="liquid liquid-strong absolute right-5 bottom-5 left-5 flex items-center gap-4 rounded-3xl px-5 py-4 text-white sm:right-8 sm:left-8">
                <Compass size={26} style={{ color: "var(--bronze2)" }} />
                <div className="relative z-10">
                  <p className="font-display tracking-wide uppercase">Wayanad, Kerala</p>
                  <p className="text-xs opacity-75">“Designed for the breeze, the green, and the gentle rhythm of slow living.”</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SELECTED WORK ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow" style={{ color: "var(--bronze)" }}>Selected work</p>
              <h2 className="mt-2">
                <KineticText text="HOMES" className="font-giant mega block text-[clamp(4rem,15vw,11rem)]" />
                <span className="font-script -mt-[.35em] block pl-[.4em] text-[clamp(2.2rem,5.5vw,4.5rem)] leading-none" ><span style={{ color: "var(--bronze2)" }}>with a concept</span></span>
              </h2>
            </div>
            <Link href="/projects" className="btn-liquid">All {projects.length} projects <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * .1} className={i === 1 ? "md:translate-y-10" : ""}>
              <TiltCard project={p} tall />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CAROUSEL ============ */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>The full collection</p>
          <h2 className="font-display mt-3 mb-9 text-3xl font-medium uppercase sm:text-5xl">Every project, one idea</h2>
        </Reveal>
        <ProjectCarousel />
      </section>

      {/* ============ FOG — Richwell mist section ============ */}
      <section className="relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
        <div className="absolute inset-0">
          <Image src={imagery.forest} alt="Mist over the green hills of Wayanad — illustrative imagery" fill sizes="100vw" quality={85} className="duotone object-cover" />
        </div>
        <div className="fog absolute inset-0" aria-hidden />
        <div className="fog-band absolute inset-x-0 top-[38%] h-40" aria-hidden />
        <div className="relative mx-auto max-w-[100rem] px-5 pt-24 sm:px-8 sm:pt-32">
          <div className="flex items-start justify-between text-[.62rem] font-semibold tracking-[.32em] uppercase text-[#171512]/70">
            <span>A CONCEPT — Architecture Studio</span>
            <span className="hidden sm:block">Architecture · Interior · Landscape</span>
            <span>Wayanad, Kerala</span>
          </div>
          <Reveal>
            <p className="mt-16 max-w-md text-sm leading-relaxed text-[#171512]/80 sm:mt-24">
              In the hills, a home should arrive the way mist does — quietly, and exactly
              where the land invites it. That is the studio&apos;s whole method.
            </p>
            <p className="font-giant mega mt-6 text-right text-[clamp(2.4rem,6vw,5rem)] text-[#171512]">
              Rooted in<br />the green
            </p>
          </Reveal>
        </div>
        <div aria-hidden className="relative mt-10 overflow-hidden select-none">
          <KineticText text="WAYANAD" className="font-giant mega block translate-y-[.22em] text-center text-[clamp(4.6rem,19.5vw,20rem)] text-white/[.16]" />
        </div>
      </section>

      {/* ============ FEATURED — TERRA-style giant type + script + glass card + hotspots ============ */}
      <section className="grain vignette relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
        <Image src={sebastian.image} alt="Sebastian Residence setting — illustrative imagery" fill sizes="100vw" quality={88} className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
        <div className="glass-stripes opacity-60" aria-hidden />
        <button type="button" className="hotspot hidden sm:flex" style={{ left: "24%", top: "42%" }} aria-label="Planned for cross-breeze">
          <i /><span>Breeze first</span>
        </button>
        <button type="button" className="hotspot hidden sm:flex" style={{ left: "68%", top: "34%" }} aria-label="Shade where it matters">
          <i /><span>Shade, composed</span>
        </button>
        <button type="button" className="hotspot hidden sm:flex" style={{ left: "84%", top: "58%" }} aria-label="Landscape as a room">
          <i /><span>Green as a room</span>
        </button>
        <div className="relative z-[2] mx-auto max-w-[100rem] px-5 pt-24 pb-16 sm:px-8 sm:pt-32">
          <div className="flex items-start justify-between text-[.62rem] font-semibold tracking-[.32em] uppercase text-white/70">
            <span>Featured project — 02</span>
            <span className="hidden md:block">Sulthan Bathery · Wayanad</span>
            <span>2,950 sq.ft</span>
          </div>
          <div aria-hidden className="relative mt-8 select-none">
            <KineticText text="SEBASTIAN" className="font-giant mega block text-[clamp(3rem,17.2vw,17rem)] text-[#f3ede2] drop-shadow-[0_10px_40px_rgba(0,0,0,.55)]" />
            <span className="font-script absolute right-[3%] -bottom-[.3em] rotate-[-4deg] text-[clamp(2.6rem,7.5vw,6.5rem)] leading-none text-[#e2c298] drop-shadow-[0_6px_24px_rgba(0,0,0,.7)]">residence</span>
          </div>
          <div className="mt-20 grid items-end gap-8 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <div className="liquid liquid-strong max-w-md rounded-[1.8rem] p-7 text-white">
                <div className="relative z-10 grid grid-cols-2 gap-6">
                  {[["Location", "Sulthan Bathery"], ["Area", "2,950 sq.ft"], ["Type", "Residence"], ["Idea", "Breeze · Green · Slow living"]].map(([k, v]) => (
                    <div key={k}>
                      <p className="text-[.62rem] tracking-[.28em] uppercase opacity-60">{k}</p>
                      <p className="font-display mt-1.5 text-base tracking-wide uppercase">{v}</p>
                    </div>
                  ))}
                </div>
                <p className="relative z-10 mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed opacity-70">
                  Imagery is illustrative atmosphere. The studio&apos;s own photography of this home lives on its Instagram.
                </p>
              </div>
            </Reveal>
            <Reveal delay={.12} className="lg:text-right">
              <p className="font-serif-i text-2xl text-white/95 sm:text-3xl">
                “Designed for the breeze, the green, and the gentle rhythm of slow living.”
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/75 lg:ml-auto lg:max-w-md">
                A family home planned around how a Kerala day actually unfolds — open to air and
                garden, shaded from the hard sun, quiet where it needs to be.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 lg:justify-end">
                <Magnetic><Link href="/projects/sebastian-residence" className="btn-liquid btn-bronze">View the project <ArrowRight size={16} /></Link></Magnetic>
                <a href={sebastian.instagram} target="_blank" rel="noreferrer" className="btn-liquid text-white"><Instagram size={16} /> See it on Instagram</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>What we do</p>
          <h2 className="font-display mt-3 text-4xl font-medium uppercase sm:text-6xl">Three disciplines,<br /><span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>one composition</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * .1}>
              <Link href={`/services#${s.slug}`} data-cursor="Explore" className="neu group block overflow-hidden rounded-[1.8rem]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={`${s.title} — illustrative imagery`} fill sizes="(max-width:1024px) 92vw, 32vw" quality={85}
                    className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span aria-hidden className="font-giant mega text-image-fill absolute -bottom-2 left-4 text-8xl drop-shadow-[0_4px_18px_rgba(0,0,0,.45)]"
                    style={{ ["--fill-img" as string]: `url(${s.image})` }}>{s.index}</span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-medium tracking-wide uppercase">{s.title}</h3>
                  <p className="font-serif-i mt-1.5" style={{ color: "var(--bronze2)" }}>{s.line}</p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{s.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--bronze)" }}>
                    Explore {s.title.toLowerCase()} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="diag-clip-r py-20 sm:py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>How a concept becomes a home</p>
            <h2 className="font-display mt-3 text-4xl font-medium uppercase sm:text-5xl">The process</h2>
          </Reveal>
          <div className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div aria-hidden className="absolute top-8 right-0 left-0 hidden h-px lg:block" style={{ background: "linear-gradient(90deg, transparent, var(--bronze), transparent)" }} />
            {processSteps.map((step, i) => (
              <Reveal key={step.index} delay={i * .09}>
                <div className="liquid group h-full rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-2">
                  <p aria-hidden className="font-giant mega text-shade relative z-10 text-6xl">{step.index}</p>
                  <h3 className="font-display relative z-10 mt-4 text-lg tracking-wide uppercase">{step.title}</h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STUDIO / FOUNDER ============ */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" style={{ boxShadow: "var(--shadow)" }}>
                <Image src={imagery.studioDesk} alt="The studio at work — illustrative imagery" fill sizes="(max-width:1024px) 92vw, 42vw" quality={85} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-[#f3ede2]">
                  <p className="eyebrow text-[#e2c298]">Founder</p>
                  <p className="font-display mt-2 text-3xl font-medium tracking-wide uppercase">{studio.founder}</p>
                  <a href={studio.founderInstagram} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm opacity-85 hover:opacity-100">
                    <Instagram size={15} /> @ar.amal_benny
                  </a>
                </div>
              </div>
              <div className="liquid liquid-strong absolute -top-5 -right-3 rounded-3xl px-5 py-4 text-white sm:-right-5">
                <p className="font-display relative z-10 text-2xl"><Counter value={3.5} suffix="k" decimals={1} /></p>
                <p className="relative z-10 text-[.6rem] tracking-[.2em] uppercase opacity-70">Community following</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={.12}>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>The studio</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] font-medium uppercase sm:text-5xl">
              A young practice,<br /><span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>rooted in Wayanad</span>
            </h2>
            <p className="mt-6 leading-relaxed" style={{ color: "var(--muted)" }}>
              A CONCEPT Architecture Studio was founded by {studio.founder} with a simple conviction:
              great homes begin with one clear concept, honestly drawn from place and life.
              From residences across Wayanad to a magazine-featured home in Kochi and a creative
              workspace inaugurated in the presence of Kerala&apos;s Agriculture Minister, the studio&apos;s
              work keeps proving that quiet, place-led design travels far.
            </p>
            <ul className="mt-7 space-y-3 text-sm">
              {["Architecture, interior & landscape under one roof", "Homes across Wayanad — and a Volume Zero-featured residence in Kochi", "A creative workspace & podcast studio designed in Wayanad"].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rotate-45" style={{ background: "var(--bronze)" }} /><span style={{ color: "var(--muted)" }}>{t}</span></li>
              ))}
            </ul>
            <Link href="/studio" className="btn-liquid mt-9">Meet the studio <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      {/* ============ INSTAGRAM ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-24">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow" style={{ color: "var(--bronze)" }}>From the studio feed</p>
              <h2 className="font-display mt-3 text-3xl font-medium uppercase sm:text-5xl">{studio.instagramHandle}</h2>
            </div>
            <a href={studio.instagram} target="_blank" rel="noreferrer" className="btn-liquid"><Instagram size={16} /> Follow the work</a>
          </div>
        </Reveal>
        <InstagramStrip />
      </section>

      {/* ============ ENQUIRY CTA ============ */}
      <section className="relative overflow-hidden py-20 sm:py-28" style={{ background: "var(--bg2)" }}>
        <div aria-hidden className="font-giant mega pointer-events-none absolute -bottom-10 left-0 text-[24vw] select-none lg:text-[19rem]"
          style={{ opacity: .16 }}><span className="text-shade">BEGIN</span></div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--bronze)" }}>Your land. Your life. Your concept.</p>
            <h2 className="font-display mt-4 text-5xl leading-[.95] font-medium uppercase sm:text-7xl">
              Let&apos;s begin<br /><span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>with A Concept</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
              Tell us about the home, interior or garden you are dreaming of. The studio reads every
              enquiry personally — or reach us instantly on WhatsApp at {studio.phoneDisplay}.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <LogoMark size={52} />
              <div>
                <p className="font-display tracking-[.2em] uppercase">A Concept</p>
                <p className="text-xs tracking-[.3em] uppercase" style={{ color: "var(--faint)" }}>Architecture Studio · Wayanad</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={.12}><EnquiryForm compact /></Reveal>
        </div>
      </section>
    </>
  );
}
