"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic, Counter } from "@/components/client";
import { studio, projects, stats, imagery } from "@/lib/data";

/* v5 hero — attached design: rounded frame, day/night Kerala home layers,
   giant A CONCEPT sandwiched between bg and sky-removed fg (depth),
   editorial copy bottom-left. GSAP scrub zoom + parallax, short pin. */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!root.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      if (reduce) return;
      const firstVisit = !sessionStorage.getItem("ac-hero-seen");
      sessionStorage.setItem("ac-hero-seen", "1");
      const tl = gsap.timeline({ delay: firstVisit ? 1.0 : 0.1, defaults: { ease: "power4.out" } });
      tl.fromTo(q("[data-hero-frame]"), { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-title]"), { yPercent: 46, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4 }, 0.25)
        .fromTo(q("[data-hero-copy]"), { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1 }, 0.7)
        .fromTo(q("[data-hero-meta]"), { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.85);
      const mm = gsap.matchMedia();
      const scrub = (end: string) => gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end, pin: true, pinType: "transform", scrub: 0.6, anticipatePin: 1 } })
        .to(q("[data-hero-bg]"), { scale: 1.18, yPercent: 5, ease: "none" }, 0)
        .to(q("[data-hero-fg]"), { scale: 1.1, yPercent: 2, ease: "none" }, 0)
        .to(q("[data-hero-title]"), { scale: 1.14, yPercent: -10, opacity: 0.12, ease: "none" }, 0)
        .to(q("[data-hero-copy]"), { y: 90, opacity: 0, ease: "none" }, 0)
        .to(q("[data-hero-frame]"), { borderRadius: 0, ease: "none" }, 0);
      mm.add("(min-width: 768px)", () => { const st = scrub("+=45%"); return () => { st.scrollTrigger?.kill(); st.kill(); }; });
      mm.add("(max-width: 767px)", () => { const st = scrub("+=30%"); return () => { st.scrollTrigger?.kill(); st.kill(); }; });
      if (window.matchMedia("(pointer:fine)").matches) {
        const layers: [string, number][] = [["[data-hero-bg]", -8], ["[data-hero-title]", 12], ["[data-hero-fg]", 5]];
        const setters = layers.map(([sel, f]) => { const el = root.current!.querySelector(sel); return el ? { x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }), f } : null; }).filter(Boolean) as { x:(v:number)=>void; y:(v:number)=>void; f:number }[];
        const move = (e: MouseEvent) => { const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5; setters.forEach(s => { s.x(nx * s.f); s.y(ny * s.f * 0.55); }); };
        const el = root.current; el?.addEventListener("mousemove", move);
        return () => el?.removeEventListener("mousemove", move);
      }
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative overflow-hidden" style={{ background: "var(--bg)" }}>
      <div className="relative h-[100svh] p-2.5 sm:p-3.5">
        <div data-hero-frame className="relative h-full overflow-hidden rounded-[26px] bg-[#101820] sm:rounded-[32px]">
          <div data-hero-bg className="absolute inset-0 will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagery.heroDay} alt="Tropical modern Kerala home in daylight — laterite, timber screens, sloped tiled roof, palms" className="hero-layer layer-day absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagery.heroNight} alt="" aria-hidden className="hero-layer layer-night absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55" aria-hidden />
          <h1 className="sr-only">A CONCEPT Architecture Studio — Where Vision Meets Built Reality</h1>
          <div data-hero-title aria-hidden className="absolute inset-x-0 top-[15%] sm:top-[13%] z-[2] text-center select-none will-change-transform">
            <span className="font-mont block text-[11.8vw] sm:text-[13.5vw] leading-[.86] font-extrabold tracking-[-.02em] text-[#f5f1e8] drop-shadow-[0_18px_50px_rgba(0,0,0,.45)] lg:text-[11.5vw]">A CONCEPT</span>
            <span className="font-serif-i mt-1 block text-[clamp(1.6rem,4vw,3rem)] text-[#f0dfc2]">architecture studio · wayanad</span>
          </div>
          <div data-hero-fg className="pointer-events-none absolute inset-0 z-[3] will-change-transform" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagery.heroFgDay} alt="" className="hero-layer layer-day absolute inset-0 h-full w-full object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagery.heroFgNight} alt="" className="hero-layer layer-night absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="absolute inset-x-0 top-0 z-[5] flex items-start justify-between px-5 pt-24 text-[.6rem] font-semibold tracking-[.3em] text-white/85 uppercase sm:px-8 sm:pt-28">
            <span data-hero-meta className="hidden sm:block">Architecture · Interior · Landscape</span>
            <span data-hero-meta className="hidden md:block">Vanitha Cover · GOPURA, Kochi</span>
            <span data-hero-meta className="hidden text-right sm:block">Wayanad · Kerala</span>
          </div>
          <div data-hero-copy className="absolute bottom-24 left-5 sm:bottom-20 z-[5] max-w-xl text-[#f5f1e8] sm:left-8 lg:bottom-16">
            <p className="eyebrow flex items-center gap-3"><span className="inline-block h-px w-9 -rotate-[38deg] bg-[#f5f1e8]" />A Concept Studio</p>
            <p className="font-mont mt-4 text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.04] font-bold">Where Vision Meets<br />Built Reality</p>
            <p className="mt-4 max-w-md text-[.98rem] leading-relaxed text-white/92">Rooted in technical excellence and driven by imagination — designing spaces that inspire clients and communities, one detail at a time.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><Link href="/projects" className="btn-liquid btn-solid">View Portfolio <ArrowRight size={16} /></Link></Magnetic>
              <Magnetic><a href={`${studio.whatsapp}?text=${encodeURIComponent("Hello A CONCEPT, I'd like to book a consultation.")}`} target="_blank" rel="noreferrer" className="btn-liquid text-white">Book a Consultation <ArrowUpRight size={16} /></a></Magnetic>
            </div>
          </div>
          <div data-hero-meta className="absolute right-6 bottom-20 z-[5] hidden text-center text-[#f5f1e8] lg:block">
            <p className="font-mont text-sm font-bold tracking-[.2em] uppercase">Step<br />Inside</p>
            <ArrowDown className="mx-auto mt-3 animate-bounce" size={18} />
          </div>
          <div className="absolute inset-x-0 bottom-0 z-[5] hidden flex-wrap items-center justify-center gap-2 px-4 pb-5 sm:flex" aria-hidden>
            <span className="chip">Vanitha Cover</span><span className="chip hidden sm:inline-flex">Minister Appreciation</span><span className="chip hidden md:inline-flex">Celebrity Testimony</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroBand() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
      <div className="mx-auto w-full max-w-[100rem] px-5 pt-16 pb-12 sm:px-8 sm:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <p className="max-w-md text-lg leading-relaxed text-white/88">
            “In A Concept Studio, we ensure spaces that respond to the needs of people and the environment.”
            <span className="mt-4 block text-xs tracking-[.28em] uppercase text-white/55">Our mission — technical excellence, driven by imagination</span>
          </p>
          <p aria-hidden className="font-giant mega text-[clamp(3rem,8.5vw,7.6rem)] lg:text-right">
            Let&apos;s begin<br /><span className="text-outline-cream">with A</span><br /><span className="text-shade">Concept.</span>
          </p>
        </div>
        <div className="stat-row mt-14 grid grid-cols-2 border-t border-white/20 lg:grid-cols-4">
          {stats.map((st) => (
            <div key={st.label} className="px-4 py-6 first:pl-0 sm:px-6">
              <p className="font-giant text-4xl sm:text-5xl"><Counter value={st.value} suffix={st.suffix} decimals={st.decimals || 0} /></p>
              <p className="mt-1 text-[.62rem] tracking-[.22em] uppercase text-white/65">{st.label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-[.68rem] tracking-[.18em] uppercase lg:grid-cols-4">
          {projects.slice(0, 4).map((pr, i) => (
            <Link key={pr.slug} href={`/projects/${pr.slug}`} className="group flex items-baseline gap-3 text-white/70 transition hover:text-white">
              <span className="text-[#c49a6c]">0{i + 1}</span>
              <span>{pr.title}<span className="block normal-case tracking-normal text-white/45">{pr.location || pr.category}</span></span>
              <ArrowUpRight size={13} className="ml-auto shrink-0 opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
