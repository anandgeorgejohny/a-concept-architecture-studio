import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Award } from "lucide-react";
import { Reveal, TiltCard, Magnetic, Instagram, HeroFx, ReelEmbed, GalleryLightbox, LocalVideo } from "@/components/client";
import { projects, imagery } from "@/lib/data";
import { ShadeDivider } from "@/components/motion";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return { title: p.title, description: `${p.title}${p.location ? `, ${p.location}` : ""} — ${p.summary} By A CONCEPT Architecture Studio, Wayanad.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} · A CONCEPT Architecture Studio`, description: p.summary, url: `/projects/${p.slug}`, images: [{ url: p.image, alt: p.real ? `${p.title} — studio project imagery` : `${p.title} — illustrative imagery` }] } };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 2);
  const more = related.length ? related : projects.filter((x) => x.slug !== p.slug).slice(0, 2);
  const hasProofScene = ["gopura", "n-kreatives", "vinu-nisha-residence"].includes(p.slug);
  const factRows = [
    ...(p.status ? [{ label: "Status", value: p.status }] : [{ label: "Status", value: "As shared by the studio" }]),
    ...p.facts.filter((f) => f.label !== "Status"),
    ...(p.credit ? [{ label: "Credits", value: p.credit }] : []),
    { label: "Imagery", value: p.real ? "Studio-supplied project assets" : "Illustrative — see Instagram post" },
  ];
  return (
    <>
      <section data-shade="1" className="shade-section shade-first relative overflow-hidden">
        <div className="p-2.5 pt-[5.5rem] sm:p-3.5 sm:pt-24">
          <HeroFx className="relative overflow-hidden rounded-[26px] bg-[#101820] text-[#f5f1e8] sm:rounded-[32px]">
            <div className="relative flex min-h-[86svh] flex-col justify-end">
              <Image data-hero-bg src={p.image} alt={p.real ? `${p.title} — studio project imagery` : `${p.title} — illustrative architectural imagery`} fill priority quality={85} sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/75" aria-hidden />
              <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 pt-14 sm:px-8">
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 text-xs tracking-[.18em] uppercase text-white/75">
                  <Link href="/" className="hover:text-white">Home</Link><span aria-hidden>/</span>
                  <Link href="/projects" className="hover:text-white">Projects</Link><span aria-hidden>/</span>
                  <span aria-current="page" className="text-white">{p.title}</span>
                  <Link href="/projects" className="liquid ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium normal-case tracking-normal text-white"><ArrowLeft size={15} /> All projects</Link>
                </nav>
              </div>
              <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 pt-16 pb-14 sm:px-8 sm:pb-16">
                <Reveal>
                  <p className="eyebrow flex flex-wrap items-center gap-3 text-[#f0dfc2]">{String(idx + 1).padStart(2, "0")} · {p.category}
                    {p.location && <span className="flex items-center gap-1.5 normal-case tracking-normal"><MapPin size={13} />{p.location}</span>}{p.area && <span>· {p.area}</span>}{p.status && <span className="chip">{p.status}</span>}<span className="chip">{p.real ? "Studio imagery" : "Illustrative imagery"}</span></p>
                  <h1 className="font-mont mt-4 text-[clamp(2.8rem,9vw,8rem)] leading-[.94] font-extrabold tracking-[-.02em] uppercase">{p.title}</h1>
                  <p className="font-serif-i mt-5 max-w-2xl text-2xl text-white/92 sm:text-3xl">{p.summary}</p>
                </Reveal>
              </div>
            </div>
          </HeroFx>
        </div>
      </section>

      <ShadeDivider tone="cream" />
      <section data-shade="2" className="shade-section"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>The story</p>
          {p.story.map((para) => <p key={para.slice(0, 24)} className="mt-5 text-lg leading-relaxed" style={{ color: "var(--muted)" }}>{para}</p>)}
          <div className="mt-12"><GalleryLightbox images={p.gallery} title={p.title} real={p.real} /></div>
          {p.video && <div className="mt-14"><p className="eyebrow mb-6" style={{ color: "var(--bronze)" }}>Project film</p><LocalVideo src={p.video.src} poster={p.video.poster} title={p.video.title} /></div>}
          {p.real ? <p className="mt-12 text-xs" style={{ color: "var(--faint)" }}>Imagery and film supplied by the studio for {p.title}.</p> : <p className="mt-12 text-xs" style={{ color: "var(--faint)" }}>Imagery is illustrative of the studio&apos;s design language, not photography of {p.title}. See the studio&apos;s own post for the real project.</p>}
        </Reveal>
        <Reveal delay={0.12}>
          <aside className="liquid sticky top-28 rounded-[1.8rem] p-7">
            <p className="eyebrow relative z-10" style={{ color: "var(--bronze)" }}>Project facts</p>
            <dl className="relative z-10 mt-5 space-y-4">
              {factRows.map((f) => (
                <div key={f.label} className="flex items-start justify-between gap-4 pb-4" style={{ borderBottom: "1px solid var(--line)" }}>
                  <dt className="text-xs tracking-[.22em] uppercase" style={{ color: "var(--faint)" }}>{f.label}</dt>
                  <dd className="text-right text-sm font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <a href={p.instagram} target="_blank" rel="noreferrer" className="btn-liquid relative z-10 mt-6 w-full justify-center"><Instagram size={16} /> View on Instagram</a>
            <Magnetic><Link href="/contact" className="btn-liquid btn-bronze relative z-10 mt-3 w-full justify-center">Dreaming of something like this? <ArrowRight size={16} /></Link></Magnetic>
          </aside>
        </Reveal>
      </div></section>

      {p.slug === "gopura" && (<>
        <ShadeDivider tone="dark" />
        <section data-shade="3" className="shade-scene relative overflow-hidden text-[#f3ede2]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-[#e2c298]"><Award size={15} /> Concept to cover</p>
              <h2 className="font-mont mt-4 max-w-3xl text-4xl leading-tight font-bold sm:text-6xl">The Vanitha cover, and the clients <span className="font-serif-i font-medium text-[#e2c298]">in their own words.</span></h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <Reveal><ReelEmbed reel="DIP8gFYy8qH" title="GOPURA — Vanitha Veedu cover" poster={imagery.vanithaCover} /></Reveal>
              <Reveal delay={0.08}><LocalVideo src={imagery.testimonialVideo} poster="/media/real-gopura.webp" title="GP & Gopika Anil — video testimony" /></Reveal>
              <Reveal delay={0.16}><ReelEmbed reel="DCJwLRnydVX" title="GOPURA — short bites" poster={imagery.founderGopura} /></Reveal>
            </div>
          </div>
        </section>
        </>)}
      {p.slug === "n-kreatives" && (<>
        <ShadeDivider tone="dark" />
        <section data-shade="3" className="shade-scene relative overflow-hidden text-[#f3ede2]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_auto]">
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-[#e2c298]"><Award size={15} /> Minister appreciation</p>
              <h2 className="font-mont mt-4 text-4xl leading-tight font-bold sm:text-6xl">Appreciated by Kerala Agriculture Minister <span className="font-serif-i font-medium text-[#e2c298]">Shri T. Siddique.</span></h2>
              <p className="mt-5 max-w-xl leading-relaxed text-white/80">Recognition for our design and interior work at N Kreatives, Wayanad — carried with gratitude.</p>
            </Reveal>
            <Reveal delay={0.1}><ReelEmbed reel="DgFtdQ0BjYC" title="Minister appreciation — N Kreatives" poster="/media/real-nkreatives.webp" /></Reveal>
          </div>
        </section>
        </>)}

      {p.slug === "vinu-nisha-residence" && (<>
        <ShadeDivider tone="dark" />
        <section data-shade="3" className="shade-scene relative overflow-hidden text-[#f3ede2]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-[#e2c298]"><Award size={15} /> Volume Zero feature</p>
              <h2 className="font-mont mt-4 max-w-3xl text-4xl leading-tight font-bold sm:text-6xl">Architecture by A CONCEPT, interiors by <span className="font-serif-i font-medium text-[#e2c298]">Atmofic Interiors.</span></h2>
              <p className="mt-5 max-w-xl leading-relaxed text-white/80">The 2,250 sq.ft Vinu &amp; Nisha Residence in Kochi was featured by Volume Zero magazine. Credits are stated exactly as published: architecture by A CONCEPT Studio (Ar. Amal Benny), interiors by Atmofic Interiors.</p>
              <a href={p.instagram} target="_blank" rel="noreferrer" className="btn-liquid btn-bronze mt-8">View the original post <ArrowRight size={15} /></a>
            </Reveal>
          </div>
        </section>
        </>)}
      <ShadeDivider tone="mist" />
      <section data-shade={hasProofScene ? "4" : "3"} className={`shade-section ${hasProofScene ? "shade-after-scene" : ""}`}><div className="mx-auto max-w-7xl px-5 py-16 pb-20 sm:px-8">
        <Reveal><h2 className="font-mont mb-9 text-3xl font-bold sm:text-5xl">Related <span className="font-serif-i font-medium" style={{ color: "var(--bronze2)" }}>concepts</span></h2></Reveal>
        <div className="grid gap-6 sm:grid-cols-2">{more.map((m, i) => <Reveal key={m.slug} delay={i * 0.1}><TiltCard project={m} /></Reveal>)}</div>
      </div></section>

      <ShadeDivider tone="dark" />
      <Link href={`/projects/${next.slug}`} data-shade={hasProofScene ? "1" : "4"} className="shade-scene group relative block overflow-hidden text-white">
        <div className="relative flex min-h-[52svh] flex-col items-center justify-center px-5 py-20 text-center">
          <Image src={next.image} alt="" fill sizes="100vw" className="editorial-img shade-img-mask object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/75" aria-hidden />
          <p className="eyebrow relative text-[#f0dfc2]">Next project</p>
          <p className="font-mont relative mt-4 text-[clamp(2.6rem,8vw,6.5rem)] leading-none font-extrabold uppercase">{next.title}</p>
          <p className="font-serif-i relative mt-3 text-2xl text-white/88">{next.location || next.category} — continue the journey</p>
          <span className="btn-liquid btn-bronze relative mt-8">View next <ArrowRight size={16} /></span>
        </div>
      </Link>
    </>
  );
}
