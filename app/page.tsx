import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ArrowDown, Compass, Leaf, Wind, Sun } from "lucide-react";
import { HeroVideo, Reveal, TiltCard, ProjectCarousel, Counter, Magnetic, EnquiryForm, InstagramStrip, ParallaxBand, LogoMark, Instagram } from "@/components/client";
import { studio, projects, services, processSteps, stats, imagery } from "@/lib/data";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const sebastian = projects.find((p) => p.slug === "sebastian-residence")!;
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
        <div className="absolute inset-0"><HeroVideo /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-[#0b0b0b]" />
        <div className="beam absolute inset-0" aria-hidden />
        {/* oversized glass A — LOFTEC-inspired, translated to the diagonal-A mark */}
        <div aria-hidden className="font-display pointer-events-none absolute top-16 -right-6 text-[46vw] leading-none font-semibold text-white/[.07] select-none sm:text-[30vw] lg:text-[24rem]"
          style={{ backdropFilter: "blur(2px)", WebkitTextStroke: "1px rgba(243,237,226,.14)", color: "transparent" }}>A</div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-36 pb-10 sm:px-8">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-[#e2c298]">
              <span className="inline-block h-px w-10 bg-[#c49a6c]" /> Architecture · Interior · Landscape — Wayanad, Kerala
            </p>
          </Reveal>
          <Reveal delay={.1}>
            <h1 className="font-display mt-5 text-[17vw] leading-[.92] font-medium tracking-tight uppercase sm:text-[13vw] lg:text-[10.5rem]">
              A Concept
              <span className="font-serif-i block text-[8.5vw] font-normal tracking-normal normal-case text-[#e2c298] sm:text-[5.5vw] lg:text-6xl">
                Let&apos;s begin with A Concept!
              </span>
            </h1>
          </Reveal>
          <div className="mt-9 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <Reveal delay={.2}>
              <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Homes designed for the breeze, the green, and the gentle rhythm of slow living —
                architecture, interiors and landscape composed as one idea, rooted in the hills of Wayanad.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic><Link href="/projects" className="btn-liquid btn-bronze">Explore projects <ArrowRight size={17} /></Link></Magnetic>
                <Magnetic><Link href="/contact" className="btn-liquid text-white">Start your concept <ArrowUpRight size={17} /></Link></Magnetic>
              </div>
            </Reveal>
            <Reveal delay={.3}>
              <div className="liquid liquid-strong grid grid-cols-3 divide-x divide-white/10 rounded-3xl text-center text-white">
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label} className="relative z-10 px-2 py-5">
                    <p className="font-display text-3xl font-medium sm:text-4xl"><Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} /></p>
                    <p className="mt-1 text-[.62rem] tracking-[.18em] uppercase opacity-70">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs text-white/65">
                <Instagram size={14} /> {studio.instagramHandle} · 90 posts · a 3.5k-strong community following the work
              </p>
            </Reveal>
          </div>
          <div className="mt-10 flex items-center justify-between text-[.65rem] tracking-[.3em] text-white/55 uppercase">
            <span className="flex items-center gap-2"><ArrowDown size={14} className="animate-bounce" /> Scroll</span>
            <span className="hidden sm:block">Founded by {studio.founder}</span>
            <span>Wayanad · Kerala · India</span>
          </div>
        </div>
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
            <div className="relative">
              <div className="diag-clip relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/5]" style={{ boxShadow: "var(--shadow)" }}>
                <Image src={imagery.forest} alt="Mist and green forest in the Western Ghats — illustrative imagery" fill sizes="(max-width:1024px) 92vw, 46vw" quality={85} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <p className="font-serif-i absolute bottom-14 left-6 max-w-[80%] text-xl text-[#f3ede2] sm:text-2xl">
                  “Designed for the breeze, the green, and the gentle rhythm of slow living.”
                </p>
              </div>
              <div className="liquid liquid-strong absolute -bottom-6 left-5 flex items-center gap-4 rounded-3xl px-5 py-4 text-white sm:left-8">
                <Compass size={26} style={{ color: "var(--bronze2)" }} />
                <div className="relative z-10">
                  <p className="font-display tracking-wide uppercase">Wayanad, Kerala</p>
                  <p className="text-xs opacity-75">Work rooted in the hills — projects across Kerala</p>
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
              <h2 className="font-display mt-3 text-4xl font-medium uppercase sm:text-6xl">Homes with<br />a concept</h2>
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

      {/* ============ FEATURED SPOTLIGHT ============ */}
      <ParallaxBand src={sebastian.image} alt="Sebastian Residence setting — illustrative imagery">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 text-[#f3ede2] sm:px-8 sm:py-32 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-[#e2c298]">Featured project</p>
            <h2 className="font-display mt-4 text-5xl leading-[.95] font-medium uppercase sm:text-7xl">Sebastian<br />Residence</h2>
            <p className="font-serif-i mt-5 max-w-md text-xl text-white/90">
              “Designed for the breeze, the green, and the gentle rhythm of slow living.”
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              Sulthan Bathery, Wayanad · 2,950 sq.ft. A family home planned around how a Kerala day actually unfolds —
              open to air and garden, shaded from the hard sun, quiet where it needs to be.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic><Link href="/projects/sebastian-residence" className="btn-liquid btn-bronze">View the project <ArrowRight size={16} /></Link></Magnetic>
              <a href={sebastian.instagram} target="_blank" rel="noreferrer" className="btn-liquid text-white"><Instagram size={16} /> See it on Instagram</a>
            </div>
          </Reveal>
          <Reveal delay={.15}>
            <div className="liquid liquid-strong rounded-[2rem] p-7 text-white sm:p-9">
              <div className="relative z-10 grid grid-cols-2 gap-6">
                {[["Location", "Sulthan Bathery"], ["Area", "2,950 sq.ft"], ["Type", "Residence"], ["Idea", "Breeze · Green · Slow living"]].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[.62rem] tracking-[.28em] uppercase opacity-60">{k}</p>
                    <p className="font-display mt-1.5 text-lg tracking-wide uppercase">{v}</p>
                  </div>
                ))}
              </div>
              <p className="relative z-10 mt-7 border-t border-white/15 pt-5 text-xs leading-relaxed opacity-70">
                Imagery is illustrative atmosphere. The studio&apos;s own photography of this home lives on its Instagram — linked above.
              </p>
            </div>
          </Reveal>
        </div>
      </ParallaxBand>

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
                  <span className="font-display absolute bottom-3 left-5 text-5xl font-semibold text-white/25">{s.index}</span>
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
                  <p className="font-display relative z-10 text-4xl font-semibold" style={{ color: "transparent", WebkitTextStroke: "1.2px var(--bronze)" }}>{step.index}</p>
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
        <div aria-hidden className="font-display pointer-events-none absolute -bottom-16 left-0 text-[26vw] leading-none font-semibold select-none lg:text-[20rem]"
          style={{ color: "transparent", WebkitTextStroke: "1px var(--line)" }}>BEGIN</div>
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
