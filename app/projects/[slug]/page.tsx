import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Reveal, TiltCard, Magnetic, Instagram, KineticText, HeroFx } from "@/components/client";
import { projects } from "@/lib/data";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: `${p.title}${p.location ? `, ${p.location}` : ""} — ${p.summary} By A CONCEPT Architecture Studio, Wayanad.`,
    openGraph: { title: `${p.title} · A CONCEPT Architecture Studio`, description: p.summary, images: [{ url: p.image }] },
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 2);
  const more = (related.length ? related : projects.filter((x) => x.slug !== p.slug).slice(0, 2));
  return (
    <>
      <section className="grain vignette relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
       <HeroFx className="relative flex min-h-[92svh] flex-col justify-end">
        <Image src={p.image} alt={`${p.title} — illustrative architectural imagery`} fill priority quality={90} sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#0b0b0b]" />
        <div className="glass-stripes opacity-60" aria-hidden />
        <div className="beam absolute inset-0" aria-hidden
          style={{ transform: "translateX(calc((var(--mx, .5) - .5) * 50px))", transition: "transform 1s cubic-bezier(.22,1,.36,1)" }} />
        <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 pt-40 pb-14 sm:px-8">
          <Reveal>
            <Link href="/projects" className="liquid inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white">
              <ArrowLeft size={15} /> All projects
            </Link>
          </Reveal>
          <Reveal delay={.08}>
            <p className="eyebrow mt-8 flex flex-wrap items-center gap-3 text-[#e2c298]">
              {p.category}{p.location && <span className="flex items-center gap-1.5 normal-case tracking-normal"><MapPin size={13} />{p.location}</span>}{p.area && <span>· {p.area}</span>}
            </p>
            <h1 className="sr-only">{p.title}</h1>
            <div aria-hidden className="relative mt-4 select-none">
              <KineticText text={p.title.toUpperCase()} delay={.1}
                className="font-giant mega text-image-fill block"
                style={{ ["--fill-img" as string]: `url(${p.image})`, fontSize: `clamp(2.6rem, ${Math.min(15, 150 / Math.max(p.title.length, 1))}vw, 12.5rem)` }} />
              <span className="font-script absolute right-[2%] -bottom-[.36em] rotate-[-3deg] text-[clamp(2.2rem,6vw,5rem)] leading-none whitespace-nowrap text-[#e2c298] drop-shadow-[0_6px_24px_rgba(0,0,0,.7)]">
                {p.category.toLowerCase()}
              </span>
            </div>
            <p className="font-serif-i mt-14 max-w-2xl text-xl text-white/90 sm:text-2xl">{p.summary}</p>
          </Reveal>
        </div>
       </HeroFx>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--bronze)" }}>The story</p>
          {p.story.map((para) => (
            <p key={para.slice(0, 24)} className="mt-5 text-lg leading-relaxed" style={{ color: "var(--muted)" }}>{para}</p>
          ))}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {p.gallery.map((g, i) => (
              <div key={g} className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[4/5] sm:translate-y-6" : "aspect-[4/5]"}`}>
                <Image src={g} alt={`${p.title} atmosphere ${i + 1} — illustrative imagery`} fill sizes="(max-width:640px) 92vw, 30vw" quality={82} className="object-cover transition duration-700 hover:scale-108" />
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs" style={{ color: "var(--faint)" }}>
            Imagery on this page is illustrative atmosphere, not photography of {p.title}. See the studio&apos;s own post for the real project.
          </p>
        </Reveal>
        <Reveal delay={.12}>
          <aside className="liquid sticky top-28 rounded-[1.8rem] p-7">
            <p className="eyebrow relative z-10" style={{ color: "var(--bronze)" }}>Project facts</p>
            <dl className="relative z-10 mt-5 space-y-4">
              {p.facts.map((f) => (
                <div key={f.label} className="flex items-start justify-between gap-4 pb-4" style={{ borderBottom: "1px solid var(--line)" }}>
                  <dt className="text-xs tracking-[.22em] uppercase" style={{ color: "var(--faint)" }}>{f.label}</dt>
                  <dd className="text-right text-sm font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <a href={p.instagram} target="_blank" rel="noreferrer" className="btn-liquid relative z-10 mt-6 w-full justify-center">
              <Instagram size={16} /> View on Instagram
            </a>
            <Magnetic>
              <Link href="/contact" className="btn-liquid btn-bronze relative z-10 mt-3 w-full justify-center">
                Dreaming of something like this? <ArrowRight size={16} />
              </Link>
            </Magnetic>
          </aside>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-medium uppercase sm:text-4xl">More concepts</h2>
            <Link href={`/projects/${next.slug}`} className="btn-liquid">Next: {next.title} <ArrowRight size={15} /></Link>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {more.map((m, i) => <Reveal key={m.slug} delay={i * .1}><TiltCard project={m} /></Reveal>)}
        </div>
      </section>
    </>
  );
}
