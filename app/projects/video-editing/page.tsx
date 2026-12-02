import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { MoreCategories } from "@/components/sections/Projects";
import ProjectBrowser from "@/components/projects/ProjectBrowser";
import { videoGroups } from "@/lib/projectGroups";

export const metadata: Metadata = pageMeta({
  title: "Video Editing & Graphic Motion Projects",
  description: "Video editing, AI-generated video ads and graphic motion by Bittu Rai: real estate films, product ads, brand identity reels, captioned explainers and website walkthroughs.",
  path: "/projects/video-editing",
});

export default function Page() {
  const groups = videoGroups();
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "Video Editing & Graphic Motion" }]}
        size="md"
        title="Video Editing & Graphic Motion"
        lede="Reels and ads I edit, animate and direct with AI: real estate films, product ads, brand identity motion and captioned explainers. Open any reel to watch it with sound."
        stats={[{ label: "Reels", value: String(total) }, { label: "Sections", value: String(groups.length) }]}
      />
      <ProjectBrowser groups={groups} placeholder="Search AI video, captions, branding…" />
      <MoreCategories current="video" tone="dark" />
      <CtaBand />
    </>
  );
}
