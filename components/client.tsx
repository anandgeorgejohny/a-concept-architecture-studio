"use client";
import { useEffect, useId, useRef, useState, ReactNode, FormEvent } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X, Sun, Moon, Phone, MessageCircle, Send, Check, ChevronLeft, ChevronRight, ChevronDown, MapPin } from "lucide-react";
import { studio, imagery, projects, Project } from "@/lib/data";

/* ---------- Logo: faithful SVG recreation of the diagonal-A mark ---------- */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="A CONCEPT logo" className="shrink-0">
      <rect width="100" height="100" fill="#0B0B0B" />
      <rect x="13" y="13" width="74" height="74" fill="#F3EDE2" />
      <polygon points="13,87 79,21 79,87" fill="#0B0B0B" />
      <rect x="13" y="13" width="74" height="74" fill="none" stroke="#F3EDE2" strokeWidth="1.5" />
    </svg>
  );
}
export function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={compact ? 36 : 42} />
      <span className="leading-none">
        <span className="logo-word block text-lg whitespace-nowrap"><span className="logo-a">A</span>CONCEPT</span>
        <span className="mt-1 block text-[.55rem] tracking-[.42em] whitespace-nowrap opacity-70">ARCHITECTURE STUDIO</span>
      </span>
    </span>
  );
}


/* Instagram glyph (brand icons are not in lucide) */
export function Instagram({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- Intro: Anand's logo-reveal film, once per session ---------- */
const INTRO_KEY = "ac-intro-seen";
export function IntroVideo() {
  const [state, setState] = useState<"pending" | "playing" | "fading" | "gone">("pending");
  const videoRef = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);
  const finish = () => {
    setState((cur) => (cur === "gone" || cur === "fading" ? cur : "fading"));
  };
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(INTRO_KEY) === "1"; } catch { /* private mode */ }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (seen || reduce || saveData) { setState("gone"); return; }
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* ignore */ }
    setState("playing");
    // Never trap the visitor: if the film has not started within 2.5s, fade out.
    timers.current.push(window.setTimeout(() => {
      const v = videoRef.current;
      if (!v || v.readyState < 2 || v.paused) finish();
    }, 2500));
    // Hard stop shortly after the 8s film should have ended.
    timers.current.push(window.setTimeout(finish, 9000));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); timers.current.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (state !== "playing" && state !== "fading") return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = prev; document.body.style.overflow = ""; };
  }, [state]);
  useEffect(() => {
    if (state !== "fading") return;
    const t = window.setTimeout(() => setState("gone"), 750);
    return () => clearTimeout(t);
  }, [state]);
  if (state === "gone") return null;
  return (
    <div
      role="dialog" aria-label="A CONCEPT Architecture Studio intro"
      onClick={finish}
      className="intro-overlay fixed inset-0 z-[120] cursor-pointer bg-black transition-all duration-700 ease-out"
      style={{ opacity: state === "fading" ? 0 : 1, transform: state === "fading" ? "scale(1.04)" : "scale(1)", pointerEvents: state === "fading" ? "none" : "auto" }}
    >
      {state !== "pending" && (
        <video
          ref={videoRef}
          className="h-full w-full object-contain min-[700px]:object-cover"
          src="/media/intro.mp4" poster="/media/intro-poster.webp"
          autoPlay muted playsInline preload="auto" disablePictureInPicture
          onTimeUpdate={(e) => { const v = e.currentTarget; if (v.duration && v.currentTime >= v.duration - 0.6) finish(); }}
          onEnded={finish} onError={finish}
        />
      )}
      <button
        type="button" aria-label="Skip intro"
        onClick={(e) => { e.stopPropagation(); finish(); }}
        className="absolute right-5 bottom-6 min-h-[44px] rounded-full border border-white/25 bg-white/10 px-5 text-[.7rem] font-semibold tracking-[.3em] text-white/90 uppercase backdrop-blur-md transition hover:bg-white/20 sm:right-8 sm:bottom-8"
      >
        Skip
      </button>
    </div>
  );
}
/* Back-compat alias (layout imports Preloader) */
export const Preloader = IntroVideo;
export function ReplayIntro() {
  return (
    <button
      type="button"
      onClick={() => { try { sessionStorage.removeItem(INTRO_KEY); } catch { /* ignore */ } window.location.href = "/"; }}
      className="underline-offset-4 hover:underline"
    >
      Replay intro
    </button>
  );
}

/* ---------- Animated cursor (fine pointers only) ---------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    setOn(true);
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const next = t?.dataset.cursor || "";
      setLabel((prev) => (prev === next ? prev : next));
    };
    const loop = () => {
      rx += (x - rx) * .16; ry += (y - ry) * .16;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move); raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div ref={dot} className="absolute h-1.5 w-1.5 rounded-full" style={{ background: "var(--bronze)" }} />
      <div ref={ring} className={`absolute flex items-center justify-center rounded-full border transition-[width,height,background] duration-300 ${label ? "h-20 w-20" : "h-9 w-9"}`}
        style={{ borderColor: "var(--bronze)", background: label ? "rgba(11,11,11,.55)" : "transparent" }}>
        {label && <span className="text-[.6rem] font-semibold tracking-[.25em] text-[#f3ede2] uppercase">{label}</span>}
      </div>
    </div>
  );
}

/* ---------- Theme toggle ---------- */
export function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => { setTheme(document.documentElement.dataset.theme || "dark"); }, []);
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ac-theme", next); } catch { /* theme still applies for this visit */ }
    setTheme(next);
  };
  return (
    <button onClick={flip} aria-label={`Switch to ${theme === "dark" ? "light day" : "dark night"} theme`}
      className="flex h-[2.85rem] items-center gap-1.5 rounded-full bg-black px-3 text-[.68rem] font-bold tracking-[.16em] text-white uppercase shadow-lg transition-transform hover:scale-[1.04] sm:px-4">
      {theme === "dark" ? <><Sun size={16} /><span className="hidden min-[430px]:inline">Light</span></> : <><Moon size={16} /><span className="hidden min-[430px]:inline">Dark</span></>}
    </button>
  );
}

/* ---------- Navigation ---------- */
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];
export function Nav() {
  const pathname = usePathname();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn(); window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-6 sm:pt-[1.15rem]">
        <div className="mx-auto flex max-w-[100rem] items-start justify-between gap-3">
          <Link href="/" aria-label="A CONCEPT Architecture Studio — home"
            className={`flex items-center gap-2.5 rounded-full bg-black py-1.5 pr-5 pl-2.5 text-white shadow-xl transition-shadow ${scrolled ? "shadow-2xl" : ""}`}>
            <LogoMark size={34} />
            <span className="leading-none">
              <span className="logo-word block text-[.82rem] whitespace-nowrap sm:text-[.98rem]"><span className="logo-a">A</span>CONCEPT</span>
              <span className="font-mont mt-1 block text-[.5rem] font-medium tracking-[.42em] whitespace-nowrap opacity-75">ARCHITECTURE STUDIO</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-0.5 rounded-full bg-[#f5f1e8]/95 px-2.5 py-1.5 shadow-xl backdrop-blur-md lg:flex" aria-label="Primary">
            {[{ href: "/studio", label: "About", chev: true }, { href: "/projects", label: "Projects", chev: true }, { href: "/services", label: "Services", chev: true }, { href: "/#process", label: "Process", chev: false }, { href: "/#journal", label: "Journal", chev: true }].map((l) => (
              <Link key={l.label} href={l.href} aria-current={pathname === l.href ? "page" : undefined}
                className={`flex min-h-[40px] items-center gap-1 rounded-full px-3.5 py-1.5 text-[.82rem] font-medium text-[#22201c] transition hover:bg-black/6 ${pathname === l.href ? "bg-black/8 font-bold" : ""}`}>
                {l.label}{l.chev && <ChevronDown size={13} strokeWidth={2.4} className="opacity-70" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link href="/contact" className="hidden h-[2.85rem] items-center gap-2.5 rounded-full bg-black pr-1.5 pl-5 text-[.84rem] font-semibold text-white shadow-xl transition-transform hover:scale-[1.03] md:inline-flex">
              Start a Project
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black"><ArrowUpRight size={15} /></span>
            </Link>
            <button ref={menuBtn} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" className="flex h-[2.85rem] w-[2.85rem] items-center justify-center rounded-full bg-black text-white shadow-xl lg:hidden"><Menu size={19} /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "polygon(0 0,100% 0,100% 0,0 0)" }} animate={{ clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" }}
            exit={{ clipPath: "polygon(0 0,100% 0,100% 0,0 0)" }} transition={{ duration: .55, ease: [.76, 0, .24, 1] }}
            id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[95] flex flex-col bg-[#0b0b0b] text-[#f3ede2]">
            <div className="flex items-center justify-between px-5 pt-6">
              <LogoLockup compact />
              <button ref={closeBtn} onClick={() => { setOpen(false); menuBtn.current?.focus(); }} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"><X size={19} /></button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-7" aria-label="Mobile">
              {navLinks.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: -34 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .07 }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="font-display group flex items-baseline gap-4 py-2 text-5xl font-medium tracking-wide uppercase">
                    <span className="text-sm" style={{ color: "var(--bronze)" }}>0{i + 1}</span>{l.label}
                    <ArrowRight className="opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="px-7 pb-10 text-sm opacity-70">
              <p className="font-serif-i text-base opacity-90">Let&apos;s begin with A Concept!</p>
              <p className="mt-2">{studio.phoneDisplay} · {studio.base}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Reveal on scroll ---------- */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={`reveal ${className || ""}`} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "160px 0px 160px 0px", amount: 0.05 }} transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="inline-block"
      onMouseMove={(e) => {
        const el = ref.current; if (!el || !window.matchMedia("(pointer:fine)").matches) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      }}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
      style={{ transition: "transform .35s cubic-bezier(.2,.9,.3,1.3)" }}>
      {children}
    </div>
  );
}

/* ---------- 3D tilt + spotlight project tile ---------- */
export function TiltCard({ project, tall = false, fill = false }: { project: Project; tall?: boolean; fill?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  return (
    <Link ref={ref} href={`/projects/${project.slug}`} data-cursor="View"
      className={`tilt group relative block overflow-hidden rounded-[1.6rem] ${fill ? "h-full w-full" : tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
      style={{ boxShadow: "var(--shadow)" }}
      onMouseMove={(e) => {
        const el = ref.current; if (!el || reduce || !window.matchMedia("(pointer:fine)").matches) return;
        if ((el as unknown as { _raf?: number })._raf) return;
        const cx = e.clientX, cy = e.clientY;
        (el as unknown as { _raf?: number })._raf = requestAnimationFrame(() => {
        (el as unknown as { _raf?: number })._raf = 0;
        const r = el.getBoundingClientRect();
        const px = (cx - r.left) / r.width, py = (cy - r.top) / r.height;
        el.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * 9}deg) rotateY(${(px - 0.5) * 11}deg) scale(1.015)`;
        el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
        const img = el.querySelector("img"); if (img) img.style.transform = `scale(1.1) translate(${(px - .5) * -10}px, ${(py - .5) * -10}px)`;
        });
      }}
      onMouseLeave={() => {
        const el = ref.current; if (!el) return;
        el.style.transform = ""; const img = el.querySelector("img"); if (img) img.style.transform = "";
      }}>
      <Image src={project.image} alt={project.real ? `${project.title} — studio project imagery` : `${project.title} — illustrative architectural imagery`} fill
        sizes="(max-width:768px) 92vw, (max-width:1200px) 46vw, 38vw" quality={85}
        className="object-cover transition-transform duration-700 ease-out" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      <div className="spot absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {project.status && <span className="chip absolute top-4 left-4">{project.status}</span>}
      <div className="absolute top-0 right-0 h-full w-10 items-center justify-center hidden sm:flex">
        <span className="vertical-label text-[.58rem] font-semibold text-white/70 uppercase">{project.category}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 text-[#f3ede2] sm:p-6" style={{ transform: "translateZ(46px)" }}>
        {project.location && <p className="mb-1.5 flex items-center gap-1.5 text-[.7rem] tracking-[.24em] uppercase opacity-80"><MapPin size={12} />{project.location}{project.area ? ` · ${project.area}` : ""}</p>}
        <h3 className="font-display text-2xl font-medium tracking-wide uppercase sm:text-3xl">{project.title}</h3>
        <p className="mt-1.5 line-clamp-2 max-w-md text-sm opacity-80">{project.summary}</p>
        <span className="tile-cta liquid mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase">
          Explore project <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}

/* ---------- Drag carousel of projects ---------- */
export function ProjectCarousel() {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });
  const nudge = (dir: number) => scroller.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  return (
    <div>
      <div ref={scroller} data-cursor="Drag"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8"
        onPointerDown={(e) => { drag.current = { down: true, x: e.clientX, left: scroller.current?.scrollLeft || 0 }; }}
        onPointerMove={(e) => { if (drag.current.down && scroller.current) scroller.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x); }}
        onPointerUp={() => { drag.current.down = false; }} onPointerLeave={() => { drag.current.down = false; }}>
        {projects.map((p) => (
          <div key={p.slug} className="w-[82vw] max-w-[430px] shrink-0 snap-center sm:w-[430px]">
            <TiltCard project={p} tall />
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <p className="text-xs tracking-[.28em] uppercase" style={{ color: "var(--faint)" }}>Drag / scroll — {projects.length} studio projects</p>
        <div className="flex gap-2">
          <button onClick={() => nudge(-1)} aria-label="Previous projects" className="liquid flex h-11 w-11 items-center justify-center rounded-full"><ChevronLeft size={18} /></button>
          <button onClick={() => nudge(1)} aria-label="Next projects" className="liquid flex h-11 w-11 items-center justify-center rounded-full"><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Animated counter (real numbers only) ---------- */
export function Counter({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "160px 0px 160px 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current || reduce) return;
    const start = performance.now(); let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      if (ref.current) ref.current.textContent = `${(value * (1 - Math.pow(1 - p, 3))).toFixed(decimals)}${suffix}`;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals, suffix, reduce]);
  /* Server/no-JS baseline is the real value; animation is decoration only. */
  return <span ref={ref} aria-label={`${value}${suffix}`}>{value.toFixed(decimals)}{suffix}</span>;
}

/* ---------- Hero video with data/reduced-motion awareness ---------- */
export function HeroVideo() {
  const [src, setSrc] = useState<string | null>(null);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current; if (!v || !src) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.08 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (reduce || conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") return;
    setSrc(window.innerWidth < 820 ? imagery.heroVideoMobile : imagery.heroVideoDesktop);
  }, []);
  return (
    <>
      <Image src={imagery.heroPoster} alt="Modern tropical home at dusk surrounded by greenery — illustrative imagery"
        fill priority quality={82} sizes="100vw" className="object-cover" />
      {src && (
        <video ref={vid} key={src} className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline
          preload="metadata" poster={imagery.heroPoster} aria-hidden>
          <source src={src} type="video/mp4" />
        </video>
      )}
    </>
  );
}

/* ---------- Parallax image band ---------- */
export function ParallaxBand({ src, alt, children }: { src: string; alt: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[14%] -bottom-[14%]">
        <Image src={src} alt={alt} fill sizes="100vw" quality={85} className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative">{children}</div>
    </div>
  );
}

/* ---------- Enquiry form ---------- */
export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const uid = useId().replace(/[:]/g, "");
  const [state, setState] = useState<"idle" | "sending" | "stored" | "temporary" | "error">("idle");
  const [error, setError] = useState("");
  const [field, setField] = useState("");
  const [waLink, setWaLink] = useState(studio.whatsapp);
  const [reference, setReference] = useState("");
  const idemRef = useRef("");
  const errorRef = useRef<HTMLParagraphElement>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    if (!idemRef.current) idemRef.current = Math.random().toString(36).slice(2) + Date.now().toString(36);
    payload.idempotencyKey = idemRef.current;
    setState("sending"); setError(""); setField("");
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (data.whatsappUrl) setWaLink(data.whatsappUrl);
      if (!res.ok) {
        setField(data.field || "");
        throw new Error(data.error || "Something went wrong. Please try WhatsApp instead.");
      }
      setReference(data.reference || "");
      idemRef.current = "";
      setState(data.durable ? "stored" : "temporary");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
      requestAnimationFrame(() => errorRef.current?.focus());
    }
  }
  if (state === "stored" || state === "temporary") {
    const durable = state === "stored";
    return (
      <div className="liquid rounded-[1.6rem] p-7 text-center sm:p-9" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--bronze)", color: "#14100a" }}><Check size={26} /></span>
        <h3 className="font-display mt-5 text-2xl tracking-wide uppercase">{durable ? "Concept received" : "One more step"}</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm" style={{ color: "var(--muted)" }}>
          {durable
            ? <>Thank you — your enquiry is stored with the studio{reference ? <> (reference <strong>{reference}</strong>)</> : null}. For the fastest reply, continue on WhatsApp with your details pre-filled.</>
            : <>Your enquiry is prepared{reference ? <> (reference <strong>{reference}</strong>)</> : null}, but this website cannot yet guarantee stored delivery. Please tap WhatsApp below to send it to the studio — that message is your confirmed copy.</>}
        </p>
        <a href={waLink} target="_blank" rel="noreferrer" className="btn-liquid btn-bronze mt-6"><MessageCircle size={17} /> {durable ? "Continue on WhatsApp" : "Send on WhatsApp"}</a>
      </div>
    );
  }
  const fid = (n: string) => `${uid}-${n}`;
  const described = (n: string) => (field === n ? `${uid}-error` : undefined);
  return (
    <form onSubmit={submit} className="liquid rounded-[1.6rem] p-6 sm:p-8" aria-describedby={`${uid}-privacy`}>
      <div className="relative grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={fid("name")} className="mb-1.5 block text-xs font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>Your name *</label>
          <input id={fid("name")} name="name" required minLength={2} maxLength={80} className="field" placeholder="Your Name" autoComplete="name" aria-invalid={field === "name"} aria-describedby={described("name")} />
        </div>
        <div>
          <label htmlFor={fid("phone")} className="mb-1.5 block text-xs font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>Phone / WhatsApp *</label>
          <input id={fid("phone")} name="phone" required minLength={7} maxLength={20} type="tel" className="field" placeholder="Phone / WhatsApp" autoComplete="tel" inputMode="tel" aria-invalid={field === "phone"} aria-describedby={described("phone")} />
        </div>
        <div>
          <label htmlFor={fid("email")} className="mb-1.5 block text-xs font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>Email Address</label>
          <input id={fid("email")} name="email" type="email" maxLength={120} className="field" placeholder="Email Address" autoComplete="email" aria-invalid={field === "email"} aria-describedby={described("email")} />
        </div>
        <div>
          <label htmlFor={fid("type")} className="mb-1.5 block text-xs font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>I am dreaming of…</label>
          <select id={fid("type")} name="projectType" className="field" defaultValue="New home (Architecture)">
            <option>New home (Architecture)</option><option>Interiors</option><option>Landscape / Garden</option>
            <option>Holiday home / Villa</option><option>Workspace / Commercial</option><option>Something else</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={fid("loc")} className="mb-1.5 block text-xs font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>Plot location &amp; approximate size</label>
          <input id={fid("loc")} name="location" maxLength={120} className="field" placeholder="Plot Location & Approximate Size — e.g. Kalpetta, Wayanad · 20 cents" autoComplete="off" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={fid("msg")} className="mb-1.5 block text-xs font-semibold tracking-[.2em] uppercase" style={{ color: "var(--muted)" }}>Tell us about your project *</label>
          <textarea id={fid("msg")} name="message" required minLength={10} maxLength={2000} rows={compact ? 3 : 5} className="field resize-none"
            placeholder="Tell us about your project — your land, your family, the life you imagine there…" aria-invalid={field === "message"} aria-describedby={described("message")} />
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      </div>
      {state === "error" && (
        <p ref={errorRef} id={`${uid}-error`} role="alert" tabIndex={-1} className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm">
          {error} Your details are still in the form — you can retry, or <a href={waLink} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">send on WhatsApp</a>.
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Magnetic>
          <button type="submit" disabled={state === "sending"} aria-busy={state === "sending"} className="btn-liquid btn-bronze disabled:opacity-60">
            {state === "sending" ? "Sending…" : <>Request a Private Consultation <Send size={16} /></>}
          </button>
        </Magnetic>
        <a href={studio.whatsapp} target="_blank" rel="noreferrer" className="btn-liquid"><MessageCircle size={16} /> WhatsApp instead</a>
      </div>
      <p id={`${uid}-privacy`} className="mt-4 text-xs" style={{ color: "var(--faint)" }}>
        No spam, ever. Your details go only to A CONCEPT Architecture Studio, to respond to this enquiry. <Link href="/privacy" className="underline underline-offset-4">Privacy notice</Link>
      </p>
    </form>
  );
}

/* ---------- Projects filter explorer ---------- */
export function ProjectsExplorer() {
  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const filters = ["All", ...categories] as const;
  const [active, setActive] = useState<string>("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)}
              className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition ${active === f ? "btn-liquid btn-bronze !py-2.5" : "liquid hover:scale-[1.03]"}`}>
              {f}<span className="ml-2 opacity-70">{count}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" aria-atomic="true" className="mb-7 text-sm" style={{ color: "var(--muted)" }}>
        {list.length} {list.length === 1 ? "project" : "projects"} shown{active !== "All" ? ` in ${active}` : ""}.
      </p>
      {list.length === 0 ? (
        <div className="liquid rounded-[1.8rem] p-10 text-center">
          <p className="font-serif-i relative z-10 text-2xl">No {active} projects are published yet.</p>
          <p className="relative z-10 mt-2 text-sm" style={{ color: "var(--muted)" }}>Browse the full index, or ask the studio about this kind of work.</p>
          <button type="button" onClick={() => setActive("All")} className="btn-liquid btn-bronze relative z-10 mt-6">Show all projects</button>
        </div>
      ) : (
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .45 }}>
                <TiltCard project={p} tall />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
      <p className="mt-8 text-xs" style={{ color: "var(--faint)" }}>
        Projects flagged with studio imagery use A CONCEPT&apos;s own supplied assets; remaining imagery is illustrative atmosphere, labelled as such. Status is shown only where the studio record states it.
      </p>
    </div>
  );
}

/* ---------- Sticky mobile CTA ---------- */
export function MobileCTA() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-[70] lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="liquid liquid-strong grid grid-cols-3 overflow-hidden rounded-full text-center text-[.8rem] font-semibold">
        <a href={studio.phoneHref} className="relative z-10 flex min-h-[52px] items-center justify-center gap-1.5 py-3"><Phone size={15} /> Call</a>
        <a href={studio.whatsapp} target="_blank" rel="noreferrer" className="relative z-10 flex min-h-[52px] items-center justify-center gap-1.5 py-3" style={{ background: "var(--bronze)", color: "#14100a" }}><MessageCircle size={15} /> WhatsApp</a>
        <Link href="/contact" className="relative z-10 flex min-h-[52px] items-center justify-center gap-1.5 py-3">Enquire <ArrowUpRight size={15} /></Link>
      </div>
    </div>
  );
}

/* ---------- Instagram strip ---------- */
export function InstagramStrip() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {projects.filter((p) => p.real).slice(0, 4).map((p, i) => (
        <Reveal key={p.slug} delay={i * .08}>
          <a href={p.instagram} target="_blank" rel="noreferrer" data-cursor="Instagram"
            className="group relative block aspect-square overflow-hidden rounded-3xl" aria-label={`${p.title} on Instagram`}>
            <Image src={p.image} alt={p.real ? `${p.title} — studio project imagery` : `${p.title} — illustrative imagery`} fill sizes="(max-width:640px) 46vw, 24vw" quality={80}
              className="object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-[#f3ede2]">
              <span className="font-display text-sm tracking-wide uppercase">{p.title}</span>
              <Instagram size={17} className="shrink-0 opacity-80 transition group-hover:scale-125" />
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- v2: kinetic letter reveal (letters rise + tracking settles) ---------- */
export function KineticText({ text, className, style, delay = 0 }: {
  text: string; className?: string; style?: React.CSSProperties; delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={className} style={style} aria-label={text} role="text">
      <span aria-hidden className="inline-flex overflow-hidden pb-[.06em] -mb-[.06em]">
        {text.split("").map((ch, i) => (
          <motion.span key={i} className="inline-block"
            initial={reduce ? false : { y: "112%", rotate: 5, opacity: 0 }}
            whileInView={{ y: "0%", rotate: 0, opacity: 1 }}
            viewport={{ once: true, margin: "160px 0px 160px 0px", amount: 0.05 }}
            transition={{ duration: .95, delay: delay + i * .045, ease: [.22, 1, .36, 1] }}>
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

/* ---------- v2: mouse-reactive hero FX layer (glass stripes + beam follow) ---------- */
export function HeroFx({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className={className}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || !window.matchMedia("(pointer:fine)").matches) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", String((e.clientX - r.left) / r.width));
        el.style.setProperty("--my", String((e.clientY - r.top) / r.height));
      }}>
      {children}
    </div>
  );
}

/* ---------- v3: frosted-glass giant word (LOFTEC letterforms) ---------- */
export function GlassWord({ text, img, className, style }: {
  text: string; img: string; className?: string; style?: React.CSSProperties;
}) {
  return (
    <span className={`glass-word font-giant ${className || ""}`}
      style={{ ["--glass-img" as string]: `url(${img})`, ...style }}>
      <span className="gw gw-blur" aria-hidden>{text}</span>
      <span className="gw gw-fill" aria-hidden>{text}</span>
      <span className="gw gw-edge" aria-hidden>{text}</span>
      <span className="gw gw-shine" aria-hidden>{text}</span>
    </span>
  );
}

/* ---------- v4 FORMA editorial project card ---------- */
export function EditorialCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block" data-cursor="View">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-[#111]">
        <Image src={project.image} alt={project.real ? `${project.title} — studio project imagery` : `${project.title} — illustrative architectural imagery`} fill
          sizes="(max-width:768px) 92vw, (max-width:1200px) 46vw, 32vw" quality={82}
          className="editorial-img object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="chip absolute bottom-4 left-4">{project.category}{project.status ? ` · ${project.status}` : ""}</span>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <p className="text-[.65rem] font-semibold tracking-[.3em] uppercase" style={{ color: "var(--bronze)" }}>
            {String(index + 1).padStart(2, "0")}{project.location ? ` — ${project.location}` : ""}
          </p>
          <h3 className="font-display mt-2 text-2xl font-medium tracking-wide uppercase sm:text-[1.7rem]">{project.title}</h3>
          <p className="mt-1.5 line-clamp-2 max-w-sm text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{project.summary}</p>
        </div>
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition group-hover:rotate-45"
          style={{ borderColor: "var(--line)" }} aria-hidden><ArrowUpRight size={17} /></span>
      </div>
      <span className="mt-3 inline-flex items-center gap-2 text-[.7rem] font-semibold tracking-[.26em] uppercase" style={{ color: "var(--bronze)" }}>
        View project <ArrowRight size={14} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/* ---------- Instagram reel embed with click-to-load facade ---------- */
export function ReelEmbed({ reel, title, poster }: { reel: string; title: string; poster: string }) {
  const [load, setLoad] = useState(false);
  return (
    <div className="relative mx-auto aspect-[9/16] w-[min(340px,86vw)] shrink-0 overflow-hidden rounded-[1.6rem] bg-black" style={{ boxShadow: "var(--shadow)" }}>
      {load ? (
        <iframe src={`https://www.instagram.com/reel/${reel}/embed`} title={title} loading="lazy"
          className="absolute inset-0 h-full w-full border-0" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setLoad(true)} className="group absolute inset-0 text-left" aria-label={`Play Instagram reel: ${title}`}>
          <Image src={poster} alt="" fill sizes="340px" className="object-cover opacity-80 transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" aria-hidden />
          <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white backdrop-blur-md transition group-hover:scale-110" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute right-4 bottom-4 left-4 text-sm font-semibold text-white">{title}
            <span className="mt-1 block text-[.65rem] font-medium tracking-[.22em] uppercase opacity-75">Watch on Instagram</span>
          </span>
        </button>
      )}
    </div>
  );
}

/* ---------- Gallery with lightbox (APG modal: focus in, trap, restore) ---------- */
export function GalleryLightbox({ images, title, real = false }: { images: string[]; title: string; real?: boolean }) {
  const kind = real ? "studio project" : "illustrative";
  const [open, setOpen] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(null); requestAnimationFrame(() => triggerRef.current?.focus()); };
  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-gallery-close]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + images.length) % images.length));
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])"));
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open !== null, images.length]);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {images.map((g, i) => (
          <button key={g + i} type="button"
            onClick={(e) => { triggerRef.current = e.currentTarget; setOpen(i); }}
            aria-label={`Open ${kind} image ${i + 1} of ${images.length} for ${title}`}
            className={`group relative overflow-hidden rounded-[1.6rem] ${i === 0 ? "aspect-[4/5] sm:translate-y-6" : "aspect-[4/5]"}`}>
            <Image src={g} alt={`${title} — ${kind} imagery ${i + 1}`} fill sizes="(max-width:640px) 92vw, 30vw" quality={82} className="editorial-img object-cover" />
            <span className="chip absolute bottom-4 left-4 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">View</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm" onClick={close}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${title} ${kind} image gallery`}
            aria-describedby="gallery-caption"
            className="relative aspect-[4/3] w-full max-w-5xl overflow-hidden rounded-[1.6rem]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={`${title} — ${kind} imagery, image ${open + 1} of ${images.length}`} fill sizes="100vw" quality={88} className="object-cover" />
            <button type="button" data-gallery-close onClick={close} aria-label="Close gallery" className="liquid absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full text-white"><X size={18} /></button>
            <button type="button" onClick={() => setOpen((open - 1 + images.length) % images.length)} aria-label="Previous image" className="liquid absolute top-1/2 left-4 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white"><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => setOpen((open + 1) % images.length)} aria-label="Next image" className="liquid absolute top-1/2 right-4 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white"><ChevronRight size={18} /></button>
            <span id="gallery-caption" aria-live="polite" className="chip absolute bottom-4 left-1/2 -translate-x-1/2">{open + 1} / {images.length} · {real ? "Studio imagery" : "Illustrative imagery"}</span>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- v11 local studio film: click-to-play, poster first ---------- */
export function LocalVideo({ src, poster, title, wide = false }: { src: string; poster: string; title: string; wide?: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <div className={`relative mx-auto overflow-hidden rounded-[1.6rem] bg-black ${wide ? "aspect-video w-full max-w-3xl" : "aspect-[9/16] w-[min(340px,86vw)] shrink-0"}`} style={{ boxShadow: "var(--shadow)" }}>
      {play ? (
        <video src={src} poster={poster} controls autoPlay playsInline preload="metadata" aria-label={title} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 text-left" aria-label={`Play film: ${title}`}>
          <Image src={poster} alt="" fill sizes={wide ? "760px" : "340px"} className="object-cover opacity-85 transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" aria-hidden />
          <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white backdrop-blur-md transition group-hover:scale-110" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute right-4 bottom-4 left-4 text-sm font-semibold text-white">{title}
            <span className="mt-1 block text-[.65rem] font-medium tracking-[.22em] uppercase opacity-75">Studio film · tap to play</span>
          </span>
        </button>
      )}
    </div>
  );
}

/* ---------- v11 ambient muted loop, pauses offscreen / reduced-motion ---------- */
export function AmbientVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current; if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.1 });
    io.observe(v); return () => io.disconnect();
  }, []);
  return <video ref={vid} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden className={className} />;
}
