import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectsExplorer } from "@/components/client";
import { imagery } from "@/lib/data";
export const metadata: Metadata = {
  title: "Projects",
  description: "Residences, interiors, a holiday home and a creative workspace by A CONCEPT Architecture Studio — from Wayanad to Kochi.",
};
export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Projects" accent="each begins with A Concept"
        text="Eight studio projects shared from the hills of Wayanad to Kochi — homes for slow living, interiors with warmth, a retreat in the green, and a workspace for creators. Tap any project for its story, and see the real work on the studio's Instagram."
        image={imagery.heroPoster} alt="Modern home at dusk — illustrative imagery" />
      <section className="mx-auto max-w-7xl px-5 py-16 pb-24 sm:px-8">
        <ProjectsExplorer />
      </section>
    </>
  );
}
