"use client";
import { useEffect, useRef, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoMark, TiltCard } from "@/components/client";
import { projects } from "@/lib/data";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Fog/shade gradient band blending section backgrounds (v6 annotation) */
export function ShadeDivider(_props: { tone?: "mist" | "dark" | "cream" }) {
  /* v7: blending is done by each section's own shade gradient — a separate
     fog band read as a dividing stripe, so this renders nothing. */
  return null;
}

/* ---------- Lenis smooth scroll + GSAP ScrollTrigger sync + data-attr effects ---------- */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      syncTouch: false,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -90, duration: 1.1 });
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
          scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.14 }, {
          yPercent: 9, scale: 1.18, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el.parentElement || el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-hero-bg]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 0, scale: 1.12 }, {
          yPercent: 16, scale: 1.22, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-float-scrub]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 30 }, {
          yPercent: -30, ease: "none",
          scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-zoom-scene]").forEach((el) => {
        gsap.fromTo(el, { scale: 0.93, y: 40 }, {
          scale: 1, y: 0, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 18%", scrub: 0.6 },
        });
        const img = el.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1.16 }, { scale: 1.03, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
      const footerMega = document.querySelector<HTMLElement>("[data-footer-mega]");
      if (footerMega) {
        gsap.fromTo(footerMega, { yPercent: 46, opacity: 0.08 }, {
          yPercent: 18, opacity: 0.34, ease: "none",
          scrollTrigger: { trigger: footerMega, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        });
      }
      const beam = document.querySelector<HTMLElement>("[data-beam-progress]");
      if (beam) {
        gsap.fromTo(beam, { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.5 },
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

/* ---------- CSS-only marquee (compositor transform, zero JS per frame) ---------- */
export function VelocityMarquee({ shade = "1" }: { shade?: string }) {
  const words = ["Architecture", "Interior", "Landscape", "Wayanad", "Slow Living", "Begin with A"];
  return (
    <div data-shade={shade} className="shade-section shade-after-scene shade-thin overflow-hidden py-5" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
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
      scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 42%", scrub: 0.6 },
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

/* ---------- Native horizontal filmstrip: snap-scroll + drag, NO pin (v6) ---------- */
export function HorizontalProjects({ heading, shade = "3" }: { heading: ReactNode; shade?: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const onScroll = () => {
    const el = scroller.current; if (!el || !bar.current) return;
    const max = el.scrollWidth - el.clientWidth;
    bar.current.style.transform = `scaleX(${max > 0 ? el.scrollLeft / max : 0})`;
  };
  const nudge = (dir: number) => scroller.current?.scrollBy({ left: dir * Math.min(520, window.innerWidth * 0.85), behavior: "smooth" });
  return (
    <section data-shade={shade} className="shade-section relative overflow-hidden py-20 sm:py-24" aria-label="Project filmstrip">
      <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
        <div>{heading}</div>
        <div className="flex shrink-0 gap-2">
          <button onClick={() => nudge(-1)} aria-label="Previous projects" className="liquid flex h-11 w-11 items-center justify-center rounded-full"><ChevronLeft size={18} /></button>
          <button onClick={() => nudge(1)} aria-label="Next projects" className="liquid flex h-11 w-11 items-center justify-center rounded-full"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div ref={scroller} data-cursor="Drag" onScroll={onScroll} tabIndex={0} role="region" aria-label="All studio projects — scroll horizontally"
        className="filmstrip mt-10 flex gap-5 px-5 pb-2 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        onPointerDown={(e) => { drag.current = { down: true, x: e.clientX, left: scroller.current?.scrollLeft || 0, moved: false }; }}
        onPointerMove={(e) => { if (!drag.current.down || !scroller.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 6) drag.current.moved = true; scroller.current.scrollLeft = drag.current.left - dx; }}
        onPointerUp={() => { drag.current.down = false; }} onPointerLeave={() => { drag.current.down = false; }}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}>
        {projects.map((pr) => (
          <div key={pr.slug} className="h-[56vh] max-h-[560px] w-[82vw] max-w-[430px] shrink-0 sm:w-[430px]">
            <TiltCard project={pr} fill />
          </div>
        ))}
        <div className="flex h-[56vh] max-h-[560px] w-[70vw] max-w-[360px] shrink-0 items-center">
          <div className="neu flex h-full w-full flex-col items-start justify-center rounded-[1.6rem] p-8">
            <p className="font-script text-5xl" style={{ color: "var(--bronze2)" }}>your home</p>
            <p className="font-display mt-3 text-3xl font-medium uppercase">could begin<br />with A Concept</p>
            <Link href="/contact" className="btn-liquid btn-bronze mt-7">Start a project <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 w-full max-w-7xl px-5 sm:px-8" aria-hidden>
        <div className="h-px w-full" style={{ background: "var(--line)" }}>
          <div ref={bar} className="h-[3px] origin-left scale-x-0 -translate-y-px" style={{ background: "linear-gradient(90deg, var(--bronze), var(--bronze2))" }} />
        </div>
        <p className="mt-3 text-[.62rem] tracking-[.3em] uppercase" style={{ color: "var(--faint)" }}>Drag / scroll — {projects.length} studio projects</p>
      </div>
    </section>
  );
}
