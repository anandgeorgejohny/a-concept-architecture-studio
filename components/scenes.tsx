"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects, studio } from "@/lib/data";
import { Reveal } from "@/components/client";

/* Split-seam masked giant word — real project slider (African Journey ref, translated) */
const farm = projects.find((p) => p.slug === "farmhouse")!;
const slides = [
  { id: farm.slug, title: farm.title, summary: farm.summary, href: `/projects/${farm.slug}`, day: farm.image, night: farm.image, chip: "Studio project" },
  { id: "house-a", title: "Timber Gable Residence", summary: "a diagonal timber gable drawn against Wayanad green — studio design render, day to moonlight.", href: "#day-night", day: "/media/house-a-day.webp", night: "/media/house-a-night.webp", chip: "Design render" },
  { id: "house-b", title: "Stone & Timber Residence", summary: "stone, terracotta tile and glass composed into the trees — studio design render, day to moonlight.", href: "#day-night", day: "/media/house-b-day.webp", night: "/media/house-b-night.webp", chip: "Design render" },
  { id: "house-c", title: "Brick & Tile Residence", summary: "brick, tile and a deep veranda under the palms — studio design render, day to moonlight.", href: "#day-night", day: "/media/house-c-day.webp", night: "/media/house-c-night.webp", chip: "Design render" },
];

export function SplitSeam() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const p = slides[i];
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <section ref={ref} id="wayanad" data-shade="4" className="shade-scene relative overflow-hidden text-white" aria-label="Wayanad — featured real projects">
      <div className="relative min-h-[92svh]">
        <AnimatePresence mode="popLayout">
          <motion.div key={p.id} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
            <motion.div style={{ y }} className="absolute inset-[-8%_0]">
              <Image src={p.day} alt={`${p.title} — ${p.chip.toLowerCase()} in daylight`} fill sizes="100vw" className="hero-layer layer-day object-cover" />
              <Image src={p.night} alt="" aria-hidden fill sizes="100vw" className="hero-layer layer-night object-cover" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {/* left frosted seam panel */}
        <div aria-hidden className="absolute inset-y-0 left-0 w-[42%] bg-black/45 backdrop-blur-[6px]" />
        <div aria-hidden className="absolute inset-y-0 left-[42%] w-px bg-white/35" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35" />
        {/* split masked word */}
        <h2 aria-label="Wayanad" className="pointer-events-none absolute inset-0 select-none">
          <span aria-hidden className="split-word split-left font-mont text-[clamp(3.2rem,13.5vw,13rem)]" style={{ ["--split-day" as string]: `url(${p.day})`, ["--split-night" as string]: `url(${p.night})` }}>WAYANAD</span>
          <span aria-hidden className="split-word split-right font-mont text-[clamp(3.2rem,13.5vw,13rem)]">WAYANAD</span>
        </h2>
        <div className="relative z-10 flex min-h-[92svh] flex-col justify-between px-5 py-24 sm:px-10">
          <Reveal>
            <p className="eyebrow text-white/85">Rooted in the green · {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</p>
          </Reveal>
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-white/92">
                There is a moment in the life of every home when land, light and breeze agree.
                That is where A CONCEPT begins — <span className="font-serif-i text-2xl text-[#e2c298]">{p.title}</span>, {p.summary}
              </p>
              <Link href={p.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-[.22em] uppercase underline-offset-8 hover:underline">
                Explore {p.title} <ArrowUpRight size={15} />
              </Link>
            </Reveal>
            <div className="flex items-center gap-5">
              <div className="flex flex-col items-center gap-2.5" role="tablist" aria-label="Featured projects">
                {slides.map((s, k) => (
                  <button key={s.id} role="tab" aria-selected={k === i} aria-label={s.title} onClick={() => setI(k)}
                    className={`block rotate-45 border transition-all duration-500 ${k === i ? "h-2.5 w-2.5 bg-white" : "h-2 w-2 border-white/60 hover:bg-white/50"}`} />
                ))}
              </div>
              <div className="flex gap-2.5">
                <button onClick={() => go(-1)} aria-label="Previous project" className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/15 backdrop-blur-md transition hover:bg-white hover:text-black"><ArrowLeft size={18} /></button>
                <button onClick={() => go(1)} aria-label="Next project" className="flex h-12 w-12 items-center justify-center rounded-lg bg-black/45 backdrop-blur-md transition hover:bg-white hover:text-black"><ArrowRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Frosted glass panel over foliage — landscape philosophy (Enjoy Nature ref, translated) */
export function GlassNature() {
  return (
    <section id="nature" data-shade="2" className="shade-scene relative overflow-hidden text-white" aria-label="Landscape philosophy">
      <Image src="/media/house-c-day.webp" alt="" aria-hidden fill sizes="100vw" className="hero-layer layer-day object-cover" />
      <Image src="/media/house-c-night.webp" alt="" aria-hidden fill sizes="100vw" className="hero-layer layer-night object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[#12240f]/45" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="glass-nature rounded-[2.2rem] p-7 sm:p-12">
            <p className="flex items-center gap-4 text-sm font-semibold tracking-[.3em] uppercase">
              <span aria-hidden className="flex flex-col gap-1.5"><span className="block h-px w-7 bg-white" /><span className="block h-px w-7 bg-white" /><span className="block h-px w-5 bg-white" /></span>
              About land and living
            </p>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[380px_1fr]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]" style={{ boxShadow: "0 30px 60px rgba(0,0,0,.4)" }}>
                <Image src="/media/house-b-day.webp" alt="Stone & Timber Residence — studio design render in daylight" fill sizes="(max-width:1024px) 92vw, 380px" className="hero-layer layer-day editorial-img object-cover" />
                <Image src="/media/house-b-night.webp" alt="" aria-hidden fill sizes="(max-width:1024px) 92vw, 380px" className="hero-layer layer-night editorial-img object-cover" />
                <span className="chip absolute bottom-4 left-4">Design render · Day / Night</span>
              </div>
              <div>
                <h2 className="font-mont text-5xl leading-[1.02] font-bold sm:text-7xl">Rooted in<br />Wayanad</h2>
                <p className="font-serif-i mt-8 text-2xl text-[#cfe3c2]">Landscape is a room, not a leftover.</p>
                <div aria-hidden className="mt-4 h-px w-56 bg-white/50" />
                <p className="mt-5 max-w-xl leading-relaxed text-white/88">
                  Native planting, reflective water and contoured stone dissolve the boundary between house and forest.
                  Courtyards breathe, decks shade the monsoon edge, and every A CONCEPT home is composed so the green
                  outside and the life inside are one continuous experience.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-white/80">Connect with nature</span>
                  <Link href="/services#landscape" className="rounded-full border border-white/60 px-5 py-2.5 text-sm transition hover:bg-white hover:text-black">Landscape &amp; terrain</Link>
                  <Link href="/projects/resort-wayanad" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e2c298]">Gallery</Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-6 text-right text-[.65rem] font-semibold tracking-[.3em] uppercase text-white/70">{studio.founder} · {studio.base}</p>
      </div>
    </section>
  );
}

/* Day → Night draggable comparison — studio design renders (v12) */
const dnHouses = [
  { id: "a", label: "Timber Gable Residence", day: "/media/house-a-day.webp", night: "/media/house-a-night.webp" },
  { id: "b", label: "Stone & Timber Residence", day: "/media/house-b-day.webp", night: "/media/house-b-night.webp" },
  { id: "c", label: "Brick & Tile Residence", day: "/media/house-c-day.webp", night: "/media/house-c-night.webp" },
];
export function DayNight() {
  const [h, setH] = useState(0);
  const [pos, setPos] = useState(50);
  const house = dnHouses[h];
  return (
    <section id="day-night" data-shade="1" className="shade-scene relative overflow-hidden text-white" aria-label="Day to night — studio design renders">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow text-white/80">One home · Two lights</p>
          <h2 className="font-condensed mt-4 text-4xl leading-[1.05] font-bold sm:text-6xl">Designed for the day. <span className="font-serif-i font-medium text-[#e2c298]">Composed for the night.</span></h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/85">Drag the seam — the same studio design render, morning to moonlight. Warmth is drawn in from the first line, not switched on at the end.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[2rem] select-none sm:aspect-[16/8]" style={{ boxShadow: "0 40px 90px rgba(0,0,0,.45)" }}>
            <Image src={house.night} alt={`${house.label} — studio design render at night`} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Image src={house.day} alt="" aria-hidden fill sizes="100vw" className="object-cover" />
            </div>
            <span className="chip absolute top-5 left-5">Day</span>
            <span className="chip absolute top-5 right-5">Night</span>
            <div aria-hidden className="absolute inset-y-0 w-px bg-white/80" style={{ left: `${pos}%` }}>
              <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white backdrop-blur-md">
                <ArrowLeft size={15} /><ArrowRight size={15} />
              </span>
            </div>
            <input type="range" min={2} max={98} value={pos} onChange={(e) => setPos(Number(e.target.value))}
              aria-label={`Reveal day or night — ${house.label}`} className="dn-range absolute inset-0 h-full w-full opacity-0" />
          </div>
        </Reveal>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2.5" role="tablist" aria-label="Choose residence">
            {dnHouses.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={k === h} onClick={() => { setH(k); setPos(50); }}
                className={`rounded-full px-5 py-2.5 text-sm transition ${k === h ? "bg-white font-semibold text-black" : "border border-white/50 hover:bg-white/15"}`}>{x.label}</button>
            ))}
          </div>
          <p className="text-[.65rem] font-semibold tracking-[.3em] uppercase text-white/65">Studio design renders · {house.label}</p>
        </div>
      </div>
    </section>
  );
}
