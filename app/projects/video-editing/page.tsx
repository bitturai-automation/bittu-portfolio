import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { MoreCategories } from "@/components/sections/Projects";
import ProjectBrowser from "@/components/projects/ProjectBrowser";
import { videoGroups } from "@/lib/projectGroups";

export const metadata: Metadata = pageMeta({
  title: "AI Video & Motion Graphics Projects",
  description: "AI-generated video ads and motion graphics by Bittu Rai: real estate films, product ads, greeting reels, intros and interface animations.",
  path: "/projects/video-editing",
});

export default function Page() {
  const groups = videoGroups();
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "AI Video & Motion Graphics" }]}
        size="md"
        title="AI Video & Motion Graphics"
        lede="Ads I direct with AI and motion pieces I animate: real estate films, product ads, greeting reels and intros. Open any video to watch it with sound."
        stats={[{ label: "Reels", value: String(total) }, { label: "Sections", value: String(groups.length) }]}
      />
      <ProjectBrowser groups={groups} placeholder="Search AI video, motion, intro…" />
      <MoreCategories current="video" tone="dark" />
      <CtaBand />
    </>
  );
}
