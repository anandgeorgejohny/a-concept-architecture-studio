import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Manrope, Oswald } from "next/font/google";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Nav, IntroVideo, ReplayIntro, Cursor, MobileCTA, LogoLockup, LogoMark, Instagram } from "@/components/client";
import { SmoothScroll, ScrollProgress } from "@/components/motion";
import { studio } from "@/lib/data";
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
    images: [{ url: "/media/hero-night.webp", width: 1920, height: 1080, alt: "Illustrative Kerala home imagery for A CONCEPT Architecture Studio" }],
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
        <footer className="shade-section relative overflow-hidden">
          <div className="pointer-events-none absolute -right-10 -bottom-24 opacity-[.05]" aria-hidden>
            <LogoMark size={380} />
          </div>
          <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-28 sm:px-8 lg:pb-12">
            <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
              <div>
                <LogoLockup />
                <p className="font-serif-i mt-5 text-lg" style={{ color: "var(--bronze2)" }}>Let&apos;s begin with A Concept!</p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  Architecture, interior and landscape from the green hills of Wayanad — designed for the breeze, the green, and the gentle rhythm of slow living.
                </p>
                <a href={studio.instagram} target="_blank" rel="noreferrer" className="liquid mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium">
                  <Instagram size={16} /> {studio.instagramHandle}
                </a>
              </div>
              <nav aria-label="Footer">
                <p className="eyebrow" style={{ color: "var(--faint)" }}>Explore</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[["/", "Home"], ["/projects", "Projects"], ["/services", "Services"], ["/studio", "Studio"], ["/contact", "Contact"]].map(([href, label]) => (
                    <li key={href}><Link href={href} className="opacity-80 transition hover:opacity-100">{label}</Link></li>
                  ))}
                </ul>
              </nav>
              <div>
                <p className="eyebrow" style={{ color: "var(--faint)" }}>Disciplines</p>
                <ul className="mt-4 space-y-2.5 text-sm" style={{ color: "var(--muted)" }}>
                  {[["architecture","Architecture"],["interior","Interior"],["landscape","Landscape"],["renovation","Renovation"]].map(([slug,label])=>(
                    <li key={slug}><Link href={`/services#${slug}`} className="opacity-80 transition hover:opacity-100">{label}</Link></li>))}
                </ul>
              </div>
              <div>
                <p className="eyebrow" style={{ color: "var(--faint)" }}>Begin a conversation</p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li><a href={studio.phoneHref} className="flex items-center gap-2.5 opacity-85 hover:opacity-100"><Phone size={15} style={{ color: "var(--bronze)" }} />{studio.phoneDisplay}</a></li>
                  <li><a href={`mailto:${studio.email}`} className="flex items-center gap-2.5 opacity-85 hover:opacity-100"><Mail size={15} style={{ color: "var(--bronze)" }} />{studio.email}</a></li>
                  <li className="flex items-center gap-2.5" style={{ color: "var(--muted)" }}><MapPin size={15} style={{ color: "var(--bronze)" }} />{studio.base}</li>
                </ul>
                <Link href="/contact" className="btn-liquid btn-bronze mt-6 !px-5 !py-2.5 text-sm">Start your concept <ArrowUpRight size={15} /></Link>
              </div>
            </div>
            <div aria-hidden className="pointer-events-none mt-16 overflow-hidden text-center select-none">
              <span data-footer-mega className="font-giant mega text-shade block translate-y-[.3em] text-[clamp(3.6rem,16.5vw,15rem)] opacity-30"><span style={{ marginRight: ".18em" }}>A</span>CONCEPT</span>
            </div>
            <div className="mt-2 flex flex-col items-start justify-between gap-3 pt-6 text-xs sm:flex-row sm:items-center" style={{ borderTop: "1px solid var(--line)", color: "var(--faint)" }}>
              <p>© {new Date().getFullYear()} A CONCEPT Architecture Studio · Founded by {studio.founder}</p>
              <p className="flex flex-wrap gap-x-5 gap-y-1 tracking-[.22em] uppercase"><a href={studio.instagram} target="_blank" rel="noreferrer" className="hover:underline">Instagram</a><a href={studio.whatsapp} target="_blank" rel="noreferrer" className="hover:underline">WhatsApp</a><a href={`mailto:${studio.email}`} className="normal-case tracking-normal hover:underline">{studio.email}</a></p>
              <p>Imagery illustrative — replace with studio photography. <Link href="/privacy" className="underline-offset-4 hover:underline">Privacy</Link> · <ReplayIntro /> · <Link href="/admin" className="underline-offset-4 hover:underline">Studio login</Link></p>
            </div>
          </div>
        </footer>
        <MobileCTA />
      </body>
    </html>
  );
}
