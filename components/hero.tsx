"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroVideo, GlassWord, Magnetic, Counter, Instagram } from "@/components/client";
import { studio, projects, stats, imagery } from "@/lib/data";

/*
 * v3 hero — LOFTEC frosted-glass letterforms + glass ring over the film,
 * TERRA script/glass-card/hotspots/pill meta, Zaha black poster band below.
 * Mouse parallax depth (lerped) + GSAP pin/scrub scroll-out.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      if (reduce) return;
      /* Slow Ken Burns on the film (inner layer; scrub zooms the outer) */
      gsap.fromTo(q("[data-ken]"), { scale: 1.06 }, {
        scale: 1.12, duration: 24, ease: "sine.inOut", yoyo: true, repeat: -1,
      });
      /* Intro — waits for the first-visit preloader */
      const firstVisit = !sessionStorage.getItem("ac-hero-seen");
      sessionStorage.setItem("ac-hero-seen", "1");
      const tl = gsap.timeline({ delay: firstVisit ? 1.15 : 0.1, defaults: { ease: "power4.out" } });
      tl.fromTo(q("[data-hero-bgwrap]"), { scale: 1.22 }, { scale: 1.08, duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-meta]"), { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12 }, 0.2)
        .fromTo(q("[data-hero-a]"), { yPercent: 34, opacity: 0, rotate: 2 }, { yPercent: 0, opacity: 1, rotate: 0, duration: 1.5 }, 0.25)
        .fromTo(q("[data-hero-ring]"), { scale: 0.72, opacity: 0, rotate: -14 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.9, ease: "power3.out" }, 0.55)
        .fromTo(q("[data-hero-script]"), { opacity: 0, x: 70, rotate: 4 }, { opacity: 1, x: 0, rotate: -4, duration: 1.2 }, 0.95)
        .fromTo(q("[data-hero-card]"), { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 1.05)
        .fromTo(q("[data-hero-side]"), { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 1.18)
        .fromTo(q("[data-hero-hotspot]"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, stagger: 0.14, ease: "back.out(2.2)" }, 1.3);

      /* Pin + scrub scroll-out: zoom, letters expand/blur/fade, fog rises */
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: root.current, start: "top top", end: "+=55%",
            pin: true, pinType: "transform", scrub: 0.6, anticipatePin: 1,
          },
        });
        st.to(q("[data-hero-bgwrap]"), { scale: 1.34, yPercent: 7, ease: "none" }, 0)
          .to(q("[data-hero-letters]"), { scale: 1.22, yPercent: -7, opacity: 0.15, ease: "none" }, 0)
          .to(q("[data-hero-ring]"), { scale: 1.55, rotate: 22, opacity: 0.25, ease: "none" }, 0)
          .to(q("[data-hero-script]"), { xPercent: 46, opacity: 0, ease: "none" }, 0)
          .to(q("[data-hero-card]"), { y: 110, opacity: 0, ease: "none" }, 0)
          .to(q("[data-hero-side]"), { y: 90, opacity: 0, ease: "none" }, 0)
          .to(q("[data-hero-meta]"), { y: -50, opacity: 0, ease: "none" }, 0)
          .fromTo(q("[data-hero-fog]"), { opacity: 0.25, yPercent: 34 }, { opacity: 1, yPercent: 0, ease: "none" }, 0);
        return () => { st.scrollTrigger?.kill(); st.kill(); };
      });
      mm.add("(max-width: 767px)", () => {
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: root.current, start: "top top", end: "+=35%",
            pin: true, pinType: "transform", scrub: 0.6, anticipatePin: 1,
          },
        });
        st.to(q("[data-hero-bgwrap]"), { scale: 1.28, yPercent: 6, ease: "none" }, 0)
          .to(q("[data-hero-letters]"), { scale: 1.16, yPercent: -6, opacity: 0.2, ease: "none" }, 0)
          .to(q("[data-hero-card]"), { y: 80, opacity: 0, ease: "none" }, 0)
          .to(q("[data-hero-side]"), { y: 60, opacity: 0, ease: "none" }, 0)
          .fromTo(q("[data-hero-fog]"), { opacity: 0.25, yPercent: 34 }, { opacity: 1, yPercent: 0, ease: "none" }, 0);
        return () => { st.scrollTrigger?.kill(); st.kill(); };
      });

      /* Mouse parallax depth — lerped via quickTo */
      if (window.matchMedia("(pointer:fine)").matches) {
        const layers: [string, number][] = [
          ["[data-hero-bgwrap]", -10], ["[data-hero-letters]", 14],
        ];
        const setters = layers.map(([sel, f]) => {
          const el = root.current!.querySelector(sel);
          return el ? {
            x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }), f,
          } : null;
        }).filter(Boolean) as { x: (v: number) => void; y: (v: number) => void; f: number }[];
        const move = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          setters.forEach((s) => { s.x(nx * s.f); s.y(ny * s.f * 0.6); });
        };
        const el = root.current;
        el?.addEventListener("mousemove", move);
        return () => el?.removeEventListener("mousemove", move);
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="vignette relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden">
        {/* Film background */}
        <div data-hero-bgwrap className="absolute inset-0">
          <div data-ken className="kenburns absolute inset-0" style={{ filter: "brightness(.68) saturate(.82) contrast(1.06)" }}>
            <HeroVideo />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/78 via-black/42 to-black/92" aria-hidden />
        <div className="glass-stripes opacity-25" aria-hidden />
        <div data-hero-beam className="beam absolute inset-0" aria-hidden />
        {/* Giant frosted-glass ring (LOFTEC O), cropped right */}
        <div data-hero-ring aria-hidden
          className="glass-ring absolute top-[16%] -right-[16vw] h-[54vmin] w-[54vmin] opacity-80 lg:-right-[9vw] lg:h-[62vmin] lg:w-[62vmin] lg:opacity-90"
          style={{ ["--ring-w" as string]: "clamp(52px, 9vmin, 110px)" }} />
        <div aria-hidden className="glass-diag absolute bottom-0 left-0 h-[46vh] w-[34vw] opacity-45" />

        {/* Corner meta */}
        <div className="relative z-[3] mx-auto flex w-full max-w-[100rem] items-start justify-between gap-4 px-5 pt-28 text-[.62rem] font-semibold tracking-[.32em] uppercase text-white/75 sm:px-8 sm:pt-32">
          <span data-hero-meta>Architecture · Interior · Landscape</span>
          <span data-hero-meta className="hidden md:block">Founded by {studio.founder}</span>
          <span data-hero-meta className="text-right">Wayanad · Kerala · India</span>
        </div>

        {/* Giant glass typography */}
        <div className="relative z-[3] flex flex-1 flex-col justify-center px-2 pt-4 sm:px-4">
          <h1 className="sr-only">A CONCEPT Architecture Studio — Let&apos;s begin with A Concept!</h1>
          <div data-hero-letters aria-hidden className="relative text-center select-none">
            <span data-hero-a className="block">
              <GlassWord text="A CONCEPT" img={imagery.heroPoster}
                className="text-[18vw] lg:text-[16.8vw]" />
            </span>
            <span data-hero-script
              className="font-script absolute right-[7%] -bottom-[.42em] rotate-[-4deg] text-[clamp(2.6rem,11vw,7rem)] lg:text-[clamp(4rem,7vw,7rem)] leading-none text-[#e8cba0] drop-shadow-[0_8px_28px_rgba(0,0,0,.75)]">
              wayanad
            </span>
          </div>
        </div>

        <div className="relative z-[3] flex flex-wrap items-center justify-center gap-2 px-5 pb-2" aria-hidden>
          <span className="chip">Architecture</span><span className="chip">Interior</span><span className="chip">Landscape</span>
          <span className="chip hidden sm:inline-flex">01 — 03 · Wayanad</span>
        </div>
        {/* Hotspots (TERRA) */}
        <button type="button" data-hero-hotspot className="hotspot hidden lg:flex" style={{ left: "11%", top: "58%" }} aria-label="Planned for cross-breeze">
          <i /><span>Breeze first</span>
        </button>
        <button type="button" data-hero-hotspot className="hotspot hidden lg:flex" style={{ left: "76%", top: "38%" }} aria-label="Shade where it matters">
          <i /><span>Shade, composed</span>
        </button>
        <button type="button" data-hero-hotspot className="hotspot hidden lg:flex" style={{ left: "88%", top: "64%" }} aria-label="Landscape as a room">
          <i /><span>Green as a room</span>
        </button>

        {/* Bottom row: glass fact card + statement/CTAs */}
        <div className="relative z-[3] mx-auto grid w-full max-w-[100rem] items-end gap-6 px-5 pb-24 sm:px-8 lg:grid-cols-[auto_1fr] lg:pb-14">
          <div data-hero-card className="liquid liquid-strong order-2 max-w-sm rounded-[1.7rem] p-6 text-white lg:order-1">
            <p className="relative z-10 text-[.62rem] tracking-[.3em] uppercase opacity-65">Featured — Sebastian Residence</p>
            <div className="relative z-10 mt-4 grid grid-cols-3 gap-5">
              {[["Location", "Sulthan Bathery"], ["Area", "2,950 sq.ft"], ["Idea", "Slow living"]].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[.58rem] tracking-[.24em] uppercase opacity-55">{k}</p>
                  <p className="font-display mt-1 text-sm tracking-wide uppercase">{v}</p>
                </div>
              ))}
            </div>
            <Link href="/projects/sebastian-residence"
              className="relative z-10 mt-5 inline-flex items-center gap-2 border-t border-white/15 pt-4 text-sm font-semibold text-[#e8cba0] hover:text-white">
              View the project <ArrowRight size={15} />
            </Link>
          </div>
          <div data-hero-side className="order-1 lg:order-2 lg:justify-self-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-white/90 sm:text-lg lg:ml-auto">
              Homes designed for the breeze, the green, and the gentle rhythm of slow living.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
              <Magnetic><Link href="/projects" className="btn-liquid btn-bronze">Explore projects <ArrowRight size={17} /></Link></Magnetic>
              <Magnetic><Link href="/contact" className="btn-liquid text-white">Start your concept <ArrowUpRight size={17} /></Link></Magnetic>
            </div>
            <p className="mt-7 hidden items-center gap-2 text-[.62rem] tracking-[.3em] uppercase text-white/55 lg:flex lg:justify-end">
              <ArrowDown size={13} className="animate-bounce" /> Scroll — <Instagram size={13} /> {studio.instagramHandle}
            </p>
          </div>
        </div>

        <div data-hero-fog className="hero-fog pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[46vh]" aria-hidden />
      </div>
    </section>
  );
}

/* Zaha poster band: black negative space, statement left, stacked type right,
   honest stats + real project index. */
export function HeroBand() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
      <div className="mx-auto w-full max-w-[100rem] px-5 pt-16 pb-12 sm:px-8 sm:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <p className="max-w-md text-lg leading-relaxed text-white/88">
            “Architecture is not decoration. It is the way a family wakes to light,
            breathes with the breeze, and lives slowly with the green.”
            <span className="mt-4 block text-xs tracking-[.28em] uppercase text-white/55">
              The A CONCEPT idea — homes rooted in Wayanad
            </span>
          </p>
          <p aria-hidden className="font-giant mega text-[clamp(3rem,8.5vw,7.6rem)] lg:text-right">
            Let&apos;s begin<br />
            <span className="text-outline-cream">with A</span><br />
            <span className="text-shade">Concept.</span>
          </p>
        </div>
        <div className="stat-row mt-14 grid grid-cols-2 border-t border-white/20 lg:grid-cols-4">
          {stats.map((st) => (
            <div key={st.label} className="px-4 py-6 first:pl-0 sm:px-6">
              <p className="font-giant text-4xl sm:text-5xl">
                <Counter value={st.value} suffix={st.suffix} decimals={st.decimals || 0} />
              </p>
              <p className="mt-1 text-[.62rem] tracking-[.22em] uppercase text-white/65">{st.label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-[.68rem] tracking-[.18em] uppercase lg:grid-cols-4">
          {projects.slice(0, 4).map((pr, i) => (
            <Link key={pr.slug} href={`/projects/${pr.slug}`}
              className="group flex items-baseline gap-3 text-white/70 transition hover:text-white">
              <span className="text-[#c49a6c]">0{i + 1}</span>
              <span>{pr.title}
                <span className="block normal-case tracking-normal text-white/45">{pr.location || pr.category}</span>
              </span>
              <ArrowUpRight size={13} className="ml-auto shrink-0 opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
      <div data-beam-progress aria-hidden className="h-[3px] origin-left"
        style={{ background: "linear-gradient(90deg, transparent, var(--bronze), var(--bronze2), transparent)" }} />
    </section>
  );
}
