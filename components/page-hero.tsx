import Image from "next/image";
import { Reveal } from "@/components/client";
export function PageHero({ eyebrow, title, accent, text, image, alt }: {
  eyebrow: string; title: string; accent?: string; text: string; image: string; alt: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-[#0b0b0b] text-[#f3ede2]">
      <Image src={image} alt={alt} fill priority quality={88} sizes="100vw" className="object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#0b0b0b]" />
      <div className="beam absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 pt-44 pb-20 sm:px-8 sm:pt-52 sm:pb-24">
        <Reveal><p className="eyebrow flex items-center gap-3 text-[#e2c298]"><span className="inline-block h-px w-10 bg-[#c49a6c]" />{eyebrow}</p></Reveal>
        <Reveal delay={.08}>
          <h1 className="font-display mt-5 text-5xl leading-[.95] font-medium uppercase sm:text-7xl lg:text-8xl">
            {title}{accent && <span className="font-serif-i block text-4xl font-normal normal-case text-[#e2c298] sm:text-6xl">{accent}</span>}
          </h1>
        </Reveal>
        <Reveal delay={.16}><p className="mt-6 max-w-2xl leading-relaxed text-white/82 sm:text-lg">{text}</p></Reveal>
      </div>
    </section>
  );
}
