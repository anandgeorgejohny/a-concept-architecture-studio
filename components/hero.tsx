"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic, Counter } from "@/components/client";
import { studio, stats, imagery } from "@/lib/data";

/* v6 hero — single 100svh stage, clean bg, solid soft-white masked title,
   no chips, Step Inside left, non-pinned scrub. */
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
      tl.fromTo(q("[data-hero-frame]"), { scale: 1.05, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-title]"), { yPercent: 34, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.35 }, 0.25)
        .fromTo(q("[data-hero-copy]"), { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05 }, 0.65)
        .fromTo(q("[data-hero-meta]"), { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 }, 0.8);
      /* Non-pinned scrub: hero glides away, never traps scroll (v6) */
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(q("[data-hero-bg]"), { scale: 1.12, yPercent: 8, ease: "none" }, 0)
        .to(q("[data-hero-fg]"), { scale: 1.12, yPercent: 8, ease: "none" }, 0)
        .to(q("[data-hero-title]"), { yPercent: -26, opacity: 0.1, ease: "none" }, 0)
        .to(q("[data-hero-copy]"), { y: 70, opacity: 0, ease: "none" }, 0)
        .to(q("[data-hero-shade]"), { opacity: 1, ease: "none" }, 0);
      if (window.matchMedia("(pointer:fine)").matches) {
        const layers: [string, number][] = [["[data-hero-bg]", -7], ["[data-hero-fg]", -7], ["[data-hero-title]", 9]];
        const setters = layers.map(([sel, f]) => { const el = root.current!.querySelector(sel); return el ? { x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }), f } : null; }).filter(Boolean) as { x:(v:number)=>void; y:(v:number)=>void; f:number }[];
        const move = (e: MouseEvent) => { const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5; setters.forEach(s2 => { s2.x(nx * s2.f); s2.y(ny * s2.f * 0.5); }); };
        const el = root.current; el?.addEventListener("mousemove", move);
        return () => el?.removeEventListener("mousemove", move);
      }
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} data-shade="1" className="shade-section shade-first relative overflow-hidden" aria-label="A CONCEPT Architecture Studio">
      <div className="relative h-[100svh] p-2.5 sm:p-3.5">
        <div data-hero-frame className="relative h-full overflow-hidden rounded-[26px] bg-[#101820] sm:rounded-[32px]">
          {/* Single clean background layer — no broken cutout (v6 annotation) */}
          <div data-hero-bg className="absolute inset-0 will-change-transform">
            <Image src={imagery.heroDay} alt="Illustrative tropical modern Kerala home in daylight — laterite, timber screens, sloped tiled roof, palms" fill priority quality={85} sizes="100vw" className="hero-layer layer-day object-cover object-center" />
            <Image src={imagery.heroNight} alt="" aria-hidden fill quality={82} sizes="100vw" className="hero-layer layer-night object-cover object-center" />
          </div>
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/18 via-transparent to-black/55" aria-hidden />
          <div className="hidden bg-gradient-to-b from-black/30 via-transparent to-black/60" aria-hidden />
          <div data-hero-title aria-hidden className="pointer-events-none absolute inset-x-0 top-[25%] z-[2] text-center select-none will-change-transform sm:top-[26%]">
            <span className="hero-title-solid font-mont block leading-[.9] font-extrabold whitespace-nowrap uppercase"
              style={{ fontSize: "clamp(2.4rem, 13vw, 15rem)", letterSpacing: ".02em" }}>
              <span style={{ marginRight: ".18em" }}>A</span>CONCEPT
            </span>
          </div>
          {/* Layer 3: repaired sky-removed cutout, pixel-aligned with bg */}
          <div data-hero-fg className="pointer-events-none absolute inset-0 z-[3] will-change-transform" aria-hidden>
            <Image src={imagery.heroFgDay} alt="" aria-hidden fill quality={85} sizes="100vw" className="hero-layer layer-day object-cover object-center" />
            <Image src={imagery.heroFgNight} alt="" aria-hidden fill quality={82} sizes="100vw" className="hero-layer layer-night object-cover object-center" />
          </div>
          
          {/* AAKRITI-style stacked glass stat cards — honest facts only */}
          <div data-hero-meta className="absolute top-[45%] right-4 z-[5] hidden w-44 flex-col gap-2.5 text-[#f5f1e8] min-[480px]:flex sm:right-8 sm:w-52" aria-label="Studio highlights">
            {[
              { big: "Vanitha Veedu", small: "Magazine cover — GOPURA, Kochi" },
              { big: "16", small: "Featured projects, Wayanad to Kochi" },
              { big: "Wayanad", small: "Rooted in Kerala, proven beyond it" },
            ].map((c) => (
              <div key={c.big} className="hero-stat rounded-2xl px-4 py-3.5">
                <p className="font-condensed text-xl leading-none sm:text-2xl">{c.big}</p>
                <p className="mt-1.5 text-[.68rem] leading-snug text-white/78">{c.small}</p>
              </div>
            ))}
          </div>
          {/* Step Inside — bottom-right circle, as target */}
          <a href="#threshold" data-hero-meta aria-label="Step inside — scroll to selected work"
            className="absolute right-4 bottom-24 z-[5] flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center rounded-full border border-white/55 bg-black/25 text-center text-[#f5f1e8] backdrop-blur-sm transition hover:bg-black/45 sm:right-8 sm:bottom-8 sm:h-24 sm:w-24">
            <span className="font-mont text-[.62rem] leading-tight font-bold tracking-[.22em] uppercase">Step<br />Inside</span>
            <ArrowDown className="mt-1.5 animate-bounce" size={15} />
          </a>
          <div data-hero-copy className="absolute bottom-24 left-5 z-[5] max-w-2xl sm:bottom-12 text-[#f5f1e8] sm:bottom-12 sm:left-10">
            <p className="eyebrow flex items-center gap-3"><span className="inline-block h-px w-9 -rotate-[38deg] bg-[#f5f1e8]" />A Concept Studio</p>
            <h1 className="font-mont mt-4 text-[clamp(2.2rem,3.9vw,3.6rem)] leading-[1.08] font-bold"><span className="sr-only">A CONCEPT Architecture Studio — </span>Where Vision Meets<br />Built Reality</h1>
            <p className="mt-4 max-w-md text-[.98rem] leading-relaxed text-white/92">Rooted in technical excellence and driven by imagination—designing spaces that inspire clients and communities, one detail at a time.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><Link href="/projects" className="btn-liquid !bg-[#f5f1e8] !text-[#141210]">View Portfolio <ArrowRight size={16} /></Link></Magnetic>
              <Magnetic><a href={`${studio.whatsapp}?text=${encodeURIComponent("Hello A CONCEPT, I'd like to book a consultation.")}`} target="_blank" rel="noreferrer" className="btn-liquid text-white">Book a Consultation <ArrowUpRight size={16} /></a></Magnetic>
            </div>
            <p className="mt-4 text-[.68rem] tracking-[.18em] text-white/72 uppercase">Illustrative imagery · Wayanad, Kerala</p>
          </div>
          {/* Fog shade rising into the next section */}
          <div data-hero-shade aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[38%] opacity-55"
            style={{ background: "linear-gradient(180deg, transparent, rgba(214,216,208,.38) 55%, rgba(20,22,20,.78))" }} />
        </div>
      </div>
    </section>
  );
}

export function HeroBand({ shade = "4" }: { shade?: string }) {
  return (
    <section data-shade={shade} className="shade-scene shade-scene-after-scene relative overflow-hidden text-[#f3ede2]">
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
      </div>
    </section>
  );
}
