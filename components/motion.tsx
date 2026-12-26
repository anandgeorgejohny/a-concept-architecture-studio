"use client";
import { useEffect, useRef, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoMark, TiltCard } from "@/components/client";
import { projects } from "@/lib/data";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Lenis smooth scroll + GSAP ScrollTrigger sync + data-attr effects ---------- */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -90, duration: 1.4 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  /* Data-attribute scroll effects, re-scanned per route */
  useEffect(() => {
    if (reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-scrub-x]").forEach((el) => {
        const amt = parseFloat(el.dataset.scrubX || "-10");
        gsap.fromTo(el, { xPercent: -amt / 2 }, {
          xPercent: amt / 2, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -9, scale: 1.18 }, {
          yPercent: 9, scale: 1.18, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el.parentElement || el, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-hero-bg]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 0, scale: 1.12 }, {
          yPercent: 16, scale: 1.22, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el, start: "top top", end: "bottom top", scrub: 1 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-float-scrub]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 30 }, {
          yPercent: -30, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
      const footerMega = document.querySelector<HTMLElement>("[data-footer-mega]");
      if (footerMega) {
        gsap.fromTo(footerMega, { yPercent: 46, opacity: 0.08 }, {
          yPercent: 18, opacity: 0.34, ease: "none",
          scrollTrigger: { trigger: footerMega, start: "top bottom", end: "bottom bottom", scrub: 1 },
        });
      }
      const beam = document.querySelector<HTMLElement>("[data-beam-progress]");
      if (beam) {
        gsap.fromTo(beam, { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.4 },
        });
      }
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 700);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { clearTimeout(t); window.removeEventListener("load", onLoad); ctx.revert(); };
  }, [pathname]);

  return null;
}

/* ---------- Thin bronze scroll-progress line ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  return (
    <motion.div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[85] h-[3px]"
      style={{ scaleX, background: "linear-gradient(90deg, var(--bronze), var(--bronze2), var(--green))" }} />
  );
}

/* ---------- Marquee whose speed reacts to scroll velocity ---------- */
export function VelocityMarquee() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const loop = gsap.to(track.current, { xPercent: -50, ease: "none", duration: 26, repeat: -1 });
    const st = ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        const v = gsap.utils.clamp(1, 5, 1 + Math.abs(self.getVelocity()) / 900);
        gsap.to(loop, { timeScale: v, duration: 0.35, overwrite: true,
          onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1.2 }) });
      },
    });
    return () => { st.kill(); loop.kill(); };
  }, []);
  const words = ["Architecture", "Interior", "Landscape", "Wayanad", "Slow Living", "Begin with A"];
  return (
    <div className="overflow-hidden py-5" style={{ borderBlock: "1px solid var(--line)", background: "var(--bg2)" }} aria-hidden>
      <div ref={track} className="flex w-max items-center gap-8 pr-8 will-change-transform">
        {[0, 1].map((n) => (
          <div key={n} className="flex items-center gap-8">
            {words.map((w) => (
              <span key={w} className="flex items-center gap-8">
                <span className="font-display text-2xl font-medium tracking-[.14em] whitespace-nowrap uppercase sm:text-3xl">{w}</span>
                <LogoMark size={22} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Manifesto words illuminate as you scroll (scrub) ---------- */
export function ScrubWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (reduced() || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const words = ref.current.querySelectorAll(".scrub-word");
    const tween = gsap.to(words, {
      opacity: 1, stagger: 0.05, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 42%", scrub: 1 },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="scrub-word">{w} </span>
      ))}
    </p>
  );
}

/* ---------- Pinned horizontal-scroll project collection (desktop) ---------- */
export function HorizontalProjects({ heading }: { heading: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !section.current || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const amount = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 64);
      const tween = gsap.to(track.current, {
        x: () => -amount(), ease: "none",
        scrollTrigger: {
          trigger: section.current, start: "top top", end: () => `+=${amount()}`,
          pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => { if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`; },
        },
      });
      return () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={section} className="relative overflow-hidden py-20 sm:py-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{heading}</div>
      <div className="hscroll-viewport mt-10">
        <div ref={track} data-cursor="Drag"
          className="hscroll-track flex w-max snap-x snap-mandatory gap-5 px-5 sm:px-8 lg:snap-none lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {projects.map((p) => (
            <div key={p.slug} className="h-[58vh] w-[82vw] max-w-[430px] shrink-0 snap-center sm:w-[430px] lg:h-[64vh] lg:w-[27rem] lg:max-w-none">
              <TiltCard project={p} fill />
            </div>
          ))}
          <div className="flex h-[58vh] w-[70vw] max-w-[360px] shrink-0 snap-center items-center lg:h-[64vh]">
            <div className="neu flex h-full w-full flex-col items-start justify-center rounded-[1.6rem] p-8">
              <p className="font-script text-5xl" style={{ color: "var(--bronze2)" }}>your home</p>
              <p className="font-display mt-3 text-3xl font-medium uppercase">could begin<br />with A Concept</p>
              <Link href="/contact" className="btn-liquid btn-bronze mt-7">Start a project <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 hidden w-full max-w-7xl px-8 lg:block" aria-hidden>
        <div className="h-px w-full" style={{ background: "var(--line)" }}>
          <div ref={bar} className="h-[3px] origin-left scale-x-0 -translate-y-px"
            style={{ background: "linear-gradient(90deg, var(--bronze), var(--bronze2))" }} />
        </div>
        <p className="mt-3 text-[.62rem] tracking-[.3em] uppercase" style={{ color: "var(--faint)" }}>
          Keep scrolling — {projects.length} studio projects
        </p>
      </div>
    </section>
  );
}
