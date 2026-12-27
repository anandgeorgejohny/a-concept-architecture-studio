import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/client";
export default function NotFound() {
  return (
    <section data-shade="2" className="shade-section relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-5 pt-32 pb-24 text-center">
      <div aria-hidden className="font-display pointer-events-none absolute text-[52vw] leading-none font-semibold select-none lg:text-[26rem]"
        style={{ color: "transparent", WebkitTextStroke: "1px var(--line)" }}>A</div>
      <div className="relative">
        <LogoMark size={76} />
        <p className="eyebrow mt-8" style={{ color: "var(--bronze)" }}>404 — no concept here</p>
        <h1 className="font-display mt-4 text-5xl font-medium uppercase sm:text-7xl">This page is<br /><span className="font-serif-i normal-case" style={{ color: "var(--bronze2)" }}>still a sketch</span></h1>
        <p className="mx-auto mt-5 max-w-md" style={{ color: "var(--muted)" }}>The page you are looking for has not been drawn yet. Let&apos;s begin again from a concept that exists.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-liquid btn-bronze">Back home <ArrowRight size={16} /></Link>
          <Link href="/projects" className="btn-liquid">View projects</Link>
        </div>
      </div>
    </section>
  );
}
