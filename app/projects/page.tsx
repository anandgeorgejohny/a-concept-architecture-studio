import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectsExplorer } from "@/components/client";
import { ShadeDivider } from "@/components/motion";
import { imagery } from "@/lib/data";
export const metadata: Metadata = {
  title: "Projects",
  description: "Residences, interiors, a holiday home and a creative workspace by A CONCEPT Architecture Studio — from Wayanad to Kochi.",
};
export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Projects" accent="each begins with A"
        text="Sixteen studio projects from the hills of Wayanad to Kochi — the Vanitha-cover GOPURA apartment, homes for slow living, a convent, holiday homes and a creative workspace. Tap any project for its story, and see the real work on the studio's Instagram."
        image={imagery.heroDay} alt="Modern home at dusk — illustrative imagery" />
      <ShadeDivider tone="cream" />
      <section data-shade="2" className="shade-section"><div className="mx-auto max-w-7xl px-5 py-16 pb-24 sm:px-8">
        <ProjectsExplorer />
      </div></section>
    </>
  );
}
