import Image from "next/image";
import { Reveal, KineticText, HeroFx } from "@/components/client";

/* v2 typographic page hero: giant image-filled title, outline echo,
   script accent, glass stripes, corner meta — same system as the home poster. */
export function PageHero({ eyebrow, title, accent, text, image, alt }: {
  eyebrow: string; title: string; accent?: string; text: string; image: string; alt: string;
}) {
  const words = title.toUpperCase();
  return (
    <section className="grain vignette relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
      <HeroFx className="relative">
        <Image src={image} alt={alt} fill priority quality={88} sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-[#0b0b0b]" />
        <div className="glass-stripes opacity-70" aria-hidden />
        <div className="beam absolute inset-0" aria-hidden
          style={{ transform: "translateX(calc((var(--mx, .5) - .5) * 50px))", transition: "transform 1s cubic-bezier(.22,1,.36,1)" }} />
        <div className="relative z-[2] mx-auto max-w-[100rem] px-5 pt-32 sm:px-8 sm:pt-36">
          <div className="flex items-start justify-between gap-4 text-[.62rem] font-semibold tracking-[.32em] uppercase text-white/70">
            <span>{eyebrow}</span>
            <span className="hidden md:block">A CONCEPT — Architecture Studio</span>
            <span className="text-right">Wayanad · Kerala</span>
          </div>
        </div>
        <div className="relative z-[2] px-2 pt-8 sm:px-4">
          <h1 className="sr-only">{title}{accent ? ` — ${accent}` : ""}</h1>
          <div aria-hidden className="relative text-center select-none">
            <KineticText text={words} delay={.1}
              className="font-giant mega text-image-fill block"
              style={{ ["--fill-img" as string]: `url(${image})`, fontSize: `clamp(3rem, ${Math.min(19, 168 / Math.max(words.length, 1))}vw, 16rem)` }} />
            {accent && (
              <span className="font-script absolute right-[4%] -bottom-[.34em] max-w-[92%] rotate-[-3deg] text-[clamp(2.3rem,6.5vw,5.5rem)] leading-none whitespace-nowrap text-[#e2c298] drop-shadow-[0_6px_24px_rgba(0,0,0,.7)]">
                {accent}
              </span>
            )}
          </div>
        </div>
        <div className="relative z-[2] mx-auto max-w-[100rem] px-5 pt-20 pb-16 sm:px-8 sm:pb-20">
          <Reveal delay={.15}>
            <p className="max-w-2xl border-l-2 border-[#c49a6c] pl-5 leading-relaxed text-white/85 sm:text-lg">{text}</p>
          </Reveal>
        </div>
        <div aria-hidden className="relative overflow-hidden select-none">
          <span className="font-giant mega text-outline-cream block translate-y-[.38em] text-center text-[clamp(3.4rem,16vw,15rem)] opacity-25">
            {words}
          </span>
        </div>
      </HeroFx>
    </section>
  );
}
