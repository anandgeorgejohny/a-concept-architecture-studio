import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Manrope, Oswald } from "next/font/google";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Nav, IntroVideo, ReplayIntro, Cursor, MobileCTA, LogoLockup, LogoMark, Instagram } from "@/components/client";
import { SmoothScroll, ScrollProgress } from "@/components/motion";
import { studio } from "@/lib/data";
import Image from "next/image";
import "./globals.css";

/* v10 type: Montserrat display / Manrope body / Cormorant italic / Oswald condensed editorial (FORMA) */
const mont = Montserrat({ subsets: ["latin"], weight: ["500","600","700","800"], variable: "--font-mont", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], style: ["italic"], weight: ["500","600"], variable: "--font-cormorant", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-condensed", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://a-concept-architecture-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "A CONCEPT Architecture Studio — Architecture · Interior · Landscape, Wayanad", template: "%s · A CONCEPT Architecture Studio" },
  description: "Let's begin with A Concept! A CONCEPT Architecture Studio, founded by Ar. Amal Benny in Wayanad, Kerala — homes designed for the breeze, the green and the gentle rhythm of slow living. Architecture, Interior, Landscape.",
  keywords: ["A CONCEPT Architecture Studio", "architect Wayanad", "architecture Kerala", "interior design Wayanad", "landscape design Kerala", "Ar. Amal Benny", "tropical modern home Kerala"],
  openGraph: {
    title: "A CONCEPT Architecture Studio — Let's begin with A Concept!",
    description: "Architecture · Interior · Landscape from Wayanad, Kerala. Homes designed for the breeze, the green and slow living.",
    type: "website", locale: "en_IN",
    images: [{ url: "/media/real-sebastian.webp", width: 1344, height: 756, alt: "Sebastian Residence by A CONCEPT Architecture Studio" }],
  },
  twitter: { card: "summary_large_image", title: "A CONCEPT Architecture Studio", description: "Architecture · Interior · Landscape — Wayanad, Kerala." },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  category: "Architecture",
};

const themeScript = `(function(){try{var t=localStorage.getItem('ac-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${mont.variable} ${cormorant.variable} ${manrope.variable} ${oswald.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><noscript><style>{`.intro-overlay{display:none!important}.reveal{opacity:1!important;transform:none!important}.scrub-word{opacity:1!important}`}</style></noscript></head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "ProfessionalService",
          name: "A CONCEPT Architecture Studio", slogan: studio.motto,
          description: "Architecture, Interior and Landscape studio rooted in Wayanad, Kerala.",
          url: siteUrl, telephone: studio.phoneDisplay, email: studio.email,
          founder: { "@type": "Person", name: studio.founder },
          address: { "@type": "PostalAddress", addressLocality: "Wayanad", addressRegion: "Kerala", addressCountry: "IN" },
          sameAs: [studio.instagram],
        }) }} />
        <SmoothScroll />
        <ScrollProgress />
        <IntroVideo />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <footer className="relative overflow-hidden bg-[#070907] text-[#f3ede2]">
          <div className="relative">
            <div className="relative h-[46svh] min-h-[340px]">
              <Image src="/media/real-meadow.webp" alt="Meadow residence at dusk by A CONCEPT Architecture Studio" fill sizes="100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#070907]" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-7 sm:px-10">
                <LogoLockup />
                <p className="text-right text-[.68rem] font-bold tracking-[.3em] uppercase text-white/90">Build slow.<br /><span className="text-[#e2c298]">Live timeless.</span></p>
              </div>
            </div>
            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid gap-12 pb-4 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
                <div>
                  <p className="font-serif-i text-2xl text-[#e2c298]">Let&apos;s begin with A Concept!</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/72">
                    Architecture, interior and landscape from the green hills of Wayanad — designed for the breeze, the green, and the gentle rhythm of slow living.
                  </p>
                  <p className="mt-5 flex items-center gap-2.5 text-sm text-white/80"><MapPin size={15} className="text-[#e2c298]" />{studio.base}</p>
                </div>
                <nav aria-label="Footer menu">
                  <p className="border-b border-white/35 pb-3 text-sm font-bold tracking-[.28em] uppercase">Menu</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {[["/", "Home"], ["/projects", "Projects"], ["/services", "Services"], ["/studio", "Studio"], ["/contact", "Contact"]].map(([href, label]) => (
                      <li key={href}><Link href={href} className="lux-link inline-block opacity-75">{label}</Link></li>
                    ))}
                  </ul>
                </nav>
                <div>
                  <p className="border-b border-white/35 pb-3 text-sm font-bold tracking-[.28em] uppercase">Socials</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    <li><a href={studio.instagram} target="_blank" rel="noreferrer" className="lux-link inline-flex items-center gap-2 opacity-75"><Instagram size={14} /> Instagram</a></li>
                    <li><a href={studio.founderInstagram} target="_blank" rel="noreferrer" className="lux-link inline-block opacity-75">Founder — @ar.amal_benny</a></li>
                    <li><a href={studio.whatsapp} target="_blank" rel="noreferrer" className="lux-link inline-block opacity-75">WhatsApp</a></li>
                  </ul>
                </div>
                <div>
                  <p className="border-b border-white/35 pb-3 text-sm font-bold tracking-[.28em] uppercase">Resources</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {[["architecture","Architecture"],["interior","Interior"],["landscape","Landscape"],["renovation","Renovation"]].map(([slug,label])=>(
                      <li key={slug}><Link href={`/services#${slug}`} className="lux-link inline-block opacity-75">{label}</Link></li>))}
                    <li><Link href="/privacy" className="lux-link inline-block opacity-75">Privacy</Link></li>
                  </ul>
                  <a href={`${studio.whatsapp}?text=${encodeURIComponent("Hello A CONCEPT, I'd like to begin with a concept.")}`} target="_blank" rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/55 px-5 py-2.5 text-sm transition hover:bg-white hover:text-black">
                    Send a message <ArrowUpRight size={14} />
                  </a>
                  <p className="mt-5 space-y-1.5 text-sm text-white/75">
                    <a href={studio.phoneHref} className="flex items-center gap-2.5 hover:text-white"><Phone size={14} className="text-[#e2c298]" />{studio.phoneDisplay}</a>
                    <a href={`mailto:${studio.email}`} className="flex items-center gap-2.5 hover:text-white"><Mail size={14} className="text-[#e2c298]" />{studio.email}</a>
                  </p>
                </div>
              </div>
              <div aria-hidden className="pointer-events-none overflow-hidden text-center select-none">
                <span data-footer-mega className="logo-word footer-mega-grad block translate-y-[.16em] text-[clamp(2.6rem,10.2vw,10.5rem)] leading-[.9] whitespace-nowrap" style={{ paddingLeft: ".22em" }}><span className="logo-a">A</span>CONCEPT</span>
              </div>
              <div className="relative flex flex-col items-start justify-between gap-3 border-t border-white/15 py-6 pb-28 text-xs text-white/55 sm:flex-row sm:items-center lg:pb-8">
                <p>© {new Date().getFullYear()} A CONCEPT Architecture Studio · Founded by {studio.founder}</p>
                <p>Studio imagery where supplied; remaining imagery labelled illustrative. · <ReplayIntro /> · <Link href="/admin" className="underline-offset-4 hover:underline">Studio login</Link></p>
              </div>
            </div>
          </div>
        </footer>
        <MobileCTA />
      </body>
    </html>
  );
}
