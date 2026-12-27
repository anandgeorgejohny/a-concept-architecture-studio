import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal, HeroFx } from "@/components/client";

/* v5 inner-page hero — attached cream editorial: framed image, Montserrat
   title, Cormorant accent, thin rules, breadcrumb, parallax scrub. */
export function PageHero({ eyebrow, title, accent, text, image, alt }: {
  eyebrow: string; title: string; accent?: string; text: string; image: string; alt: string;
}) {
  return (
    <section data-shade="1" className="shade-section shade-first relative overflow-hidden">
      <div className="p-2.5 pt-[5.5rem] sm:p-3.5 sm:pt-24">
        <HeroFx className="relative overflow-hidden rounded-[26px] bg-[#101820] text-[#f5f1e8] sm:rounded-[32px]">
          <div className="relative flex min-h-[72svh] flex-col justify-end">
            <Image data-hero-bg src={image} alt={alt} fill priority quality={85} sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/72" aria-hidden />
            <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 pt-16 sm:px-8">
              <div className="flex items-center justify-between gap-4 text-[.62rem] font-semibold tracking-[.3em] uppercase text-white/80">
                <span>{eyebrow}</span><span className="hidden md:block">A CONCEPT — Architecture Studio</span><span>Wayanad · Kerala</span>
              </div>
              <nav aria-label="Breadcrumb" className="mt-6 text-xs tracking-[.18em] uppercase text-white/70">
                <Link href="/" className="hover:text-white">Home</Link><span aria-hidden> / </span><span aria-current="page" className="text-white">{title}</span>
              </nav>
            </div>
            <div className="relative z-[2] mx-auto w-full max-w-[100rem] px-5 pt-10 pb-14 sm:px-8 sm:pb-16">
              <Reveal>
                <h1 className="font-mont text-[clamp(3rem,10vw,8.5rem)] leading-[.94] font-extrabold tracking-[-.02em] uppercase">
                  {title}
                  {accent && <span className="font-serif-i block text-[clamp(1.8rem,4.5vw,3.6rem)] font-medium normal-case" style={{ color: "#f0dfc2" }}>{accent}</span>}
                </h1>
                <p className="mt-7 max-w-2xl border-l-2 border-[#c49a6c] pl-5 leading-relaxed text-white/88 sm:text-lg">{text}</p>
                <Link href="/" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[.24em] uppercase text-white/75 hover:text-white"><ArrowLeft size={14} /> Back home</Link>
              </Reveal>
            </div>
          </div>
        </HeroFx>
      </div>
    </section>
  );
}
