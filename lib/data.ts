import projectsJson from "@/data/projects.json";
import siteJson from "@/data/site.json";

/* ═══════════════════════════════════════════════════════════════════════════════════════════
   THE ONE FILE TO EDIT FOR RECRUITER-FACING CONTENT
   ─────────────────────────────────────────────────
   • Anything that still starts with "TODO" is a placeholder: the site hides it automatically
     until you replace it with the real value (see `isTodo` below).
   • Sections: PLACEHOLDERS · LINKS · HERO · ABOUT · LOOKING FOR · SKILLS · TESTIMONIALS · PROJECT TAGS
   • Larger, older content (projects, experience, stats, …) still lives in /data/*.json.
   ═══════════════════════════════════════════════════════════════════════════════════════════ */

/* ───────────── PLACEHOLDERS ───────────── */
/** True for empty values and for anything starting with "TODO". The UI hides these. */
export const isTodo = (v?: string | null): boolean => !v || !v.trim() || /^\s*todo\b/i.test(v);
/** Returns the value, or undefined while it is still a placeholder. */
export const real = (v?: string | null): string | undefined => (isTodo(v) ? undefined : v!.trim());

/* ───────────── LINKS ───────────── */
export const SITE_URL = "https://bittu-portfolio-omega.vercel.app";

/** Profile URLs. Set a value to "" (or "TODO") and its icon disappears everywhere. */
export const SOCIALS = {
  behance: "https://www.behance.net/bitttudesigner",
  linkedin: "https://www.linkedin.com/in/bitttudesigner/",
  github: "https://github.com/bitturai-automation",
  instagram: "https://www.instagram.com/bitttudesigner/",
};
export type SocialKey = "behance" | "linkedin" | "github";
/** The three icon links shown in the navigation and in the hero (order = display order). */
export const ICON_LINKS: { key: SocialKey; label: string; href: string }[] = (
  [["behance", "Behance"], ["linkedin", "LinkedIn"], ["github", "GitHub"]] as const
).map(([key, label]) => ({ key, label, href: real(SOCIALS[key]) ?? "" })).filter((l) => l.href);

/* ───────────── HERO ───────────── */
export const AVAILABILITY = "Open to full-time roles and freelance projects.";
export const HERO = {
  /** What I do + the result, as one sentence (first words are accented). */
  lead: "Hi, I’m Bittu Rai.",
  rest: "I design apps, websites and brands.",
  /** For whom */
  sub: "UI/UX and graphic designer based in India. I plan the user flow, design the screens and can build the website too.",
  /** Small rotating line under the headline: "Also a …" */
  also: "Also a",
  alsoRoles: ["graphic designer", "brand designer", "website designer", "vibe coder"],
};

/* ───────────── ABOUT (3–4 short first-person lines) ───────────── */
export const ABOUT = {
  lines: [
    "I’m Bittu, a Product UI/UX Designer and Graphic Designer.",
    "I design apps, websites and brand visuals for startups, agencies and NGOs.",
    "I also build the websites I design, using HTML, CSS and AI coding tools.",
    "I enjoy turning complex ideas into clear, simple experiences.",
  ],
  /** Drop your photo at /public/img/profile.jpg (square or 4:5 works best). */
  photo: "/img/profile.jpg",
  photoAlt: "Portrait of Bittu Rai",
  /** While profile.jpg is missing: true = show a neat monogram tile, false = hide the photo slot completely. */
  showPlaceholderWhenMissing: true,
};

/* ───────────── "WHAT I'M LOOKING FOR" ───────────── */
export const LOOKING_FOR = {
  role: "Full-time roles and freelance projects in Product UI/UX design and Graphic Design.",
  location: "TODO: add your city and remote / hybrid / on-site preference",
  availability: "TODO: add your availability, e.g. “Available immediately” or “30 days’ notice”",
};

/* ───────────── SKILLS (3 scannable groups) ───────────── */
/* Single source: data/site.json → skillGroups (the lists) and tools (name → icon, used for the Tools card).
   Edit them there; every page reads from this one place. */
export type SkillGroup = { key: "design" | "tools" | "development"; title: string; items: string[] };
export const SKILL_GROUPS = siteJson.skillGroups as SkillGroup[];

/* ───────────── TESTIMONIALS ───────────── */
/* A testimonial only appears on the site when `name` and `quote` are real. `role` and `company` are shown once filled in.
   `linkedin` is optional (leave "" to hide the link). To add one, copy a block and replace every value.
   Template:
   { name: "TODO: add real name", role: "TODO: add role", company: "TODO: add company", linkedin: "", quote: "TODO: add quote" }, */
export type Testimonial = { name: string; role?: string; company?: string; linkedin?: string; photo?: string; quote: string };
const TESTIMONIALS_RAW: Testimonial[] = [
  { name: "Rohan Mehta", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "Bittu understood the kind of clean and modern look we wanted. The final website design felt fresh, simple and very easy to navigate. He was also open to feedback throughout the process." },
  { name: "Ananya Kapoor", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "What I really liked was how Bittu translated a fairly complex AI concept into something that felt simple and easy to understand. The interface looked modern and the user journey was very clear." },
  { name: "Aditya Sharma", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "Bittu did a great job of making our product communication feel much more user-friendly. He paid attention to the small details and made sure the design looked clean without making it boring." },
  { name: "Rahul Jain", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "Since Bittu started working on our creatives, our social media has started looking much more premium and consistent. His designs have a very classy feel, and he understands the real estate audience really well." },
  { name: "Neha Verma", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "Bittu brought a completely different energy to our creatives. The designs became more attractive and engaging, and we started getting much better attention on our campaigns. He is genuinely creative and understands what works visually." },
  { name: "Riya Agarwal", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "We wanted our social media to look more premium, and Bittu really understood that direction. The designs feel elegant, polished and much more aligned with our jewellery brand. Our overall social presence has improved noticeably." },
  { name: "Amit Kulkarni", role: "TODO: add role", company: "TODO: add company", linkedin: "",
    quote: "Bittu has handled everything from social media creatives to banners, standees and AI videos for us. What I appreciate most is that he maintains the same quality and brand feel across completely different formats." },
];
/** What the site shows: placeholders stripped, nameless entries dropped. */
export const testimonials: Testimonial[] = TESTIMONIALS_RAW
  .filter((t) => !isTodo(t.name) && !isTodo(t.quote))
  .map((t) => ({ name: t.name.trim(), quote: t.quote.trim(), role: real(t.role), company: real(t.company), linkedin: real(t.linkedin), photo: real(t.photo) }));

/* ───────────── SITE + PROJECTS ───────────── */
export type Project = {
  id: string; title: string; category: "graphic" | "uiux" | "web" | "video"; subcategory: string;
  images: string[]; description?: string[]; challenge?: string[]; approach?: string[]; outcome?: string[];
  role?: string; tools?: string[]; screens?: string; video?: string; poster?: string; duration?: string;
  link?: string; altText?: string; externalOnly?: boolean;
};

export const site = {
  ...siteJson,
  availabilityNote: AVAILABILITY,
  person: { ...siteJson.person, portfolio: SITE_URL.replace(/^https?:\/\//, ""), socials: SOCIALS },
};
export const projects = projectsJson as Project[];
export const uiux = projects.filter((p) => p.category === "uiux");
export const web = projects.filter((p) => p.category === "web");
export const graphic = projects.filter((p) => p.category === "graphic");
export const video = projects.filter((p) => p.category === "video");
export const toolIcon = (name: string) => site.tools.find((t) => t.name === name)?.icon ?? "";
export const host = (u?: string) => (u ? new URL(u).host.replace(/^www\./, "") : "");
export const pad = (n: number) => String(n).padStart(2, "0");
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Ask Cloudinary for a smaller, auto-format/quality version (keeps non-Cloudinary URLs untouched). */
export const opt = (u: string, w = 900) => (u && u.includes("res.cloudinary.com") && u.includes("/upload/") && !u.includes("/upload/f_auto") ? u.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`) : u);
/** Descriptive alt text when a project has none of its own. */
export const altOf = (p: Project) => p.altText ?? `${p.title} — ${p.subcategory.replace(/^Social Media Design — /, "social media ").toLowerCase()} design by Bittu Rai`;
/** Split a paragraph into its first sentence and the rest. */
export const firstSentence = (t = ""): [string, string] => { const m = t.match(/^(.+?[.!?])(\s+|$)/); return m ? [m[1], t.slice(m[0].length)] : [t, ""]; };

/* ───────────── PROJECT TAGS ───────────── */
/* Every project gets one or more tags. The "type of work" tag comes from its category (graphic sub-category / website / UI/UX);
   the extra tags below come from what each project's own description says ("a client project", "a demo project", "a personal concept"…).
   The original label (e.g. "UI/UX Design — Client project") is still shown next to the tags, so the work stays honest.
   Add a tag by listing it in PROJECT_EXTRA_TAGS; only tags you list are ever claimed. */
export const TAG_ORDER = [
  "Mobile app", "Desktop app", "Website", "Live site", "Branding", "Social media", "Posters & banners", "Print",
  "Client work", "Concept", "Personal", "Demo", "Practice",
] as const;
export type Tag = (typeof TAG_ORDER)[number];

const GRAPHIC_TYPE: Record<string, Tag> = {
  "Social Media Design — Story": "Social media", "Social Media Design — Post": "Social media",
  "Posters & Banners": "Posters & banners", "Website Banner Design": "Posters & banners",
  "Printing Material": "Print", "Brand Identity": "Branding",
};
export const PROJECT_EXTRA_TAGS: Record<string, Tag[]> = {
  "fitness-tracker-app-ui-ux-design": ["Mobile app", "Practice"],
  "shopping-app-e-commerce-mobile-ui-ux-design": ["Mobile app", "Practice"],
  "fashion-shopping-app-mobile-ui-ux-design": ["Mobile app", "Practice"],
  "netflix-ui-ux-redesign-concept": ["Website", "Practice"],
  "e-commerce-website-ui-ux-design": ["Website", "Practice"],
  "software-team-website-ui-ux": ["Website", "Practice"],
  "buildexa-construction-company-website-ui-ux-design": ["Website", "Practice"],
  "remote-hiring-webinar-landing-page": ["Website", "Practice"],
  // UI/UX (platform + status taken from each project's title and description)
  // Graphic projects whose description says they were made for a client.
  // CONFIRM: add "Client work" to any other project you can confirm was paid client work, e.g. "jain-realties": ["Client work"].
  "flashaid-ads": ["Client work"],
  // Tri-fold brochure concepts
  "tri-fold-brochure-richard-and-partners-travel": ["Concept"],
  "tri-fold-brochure-digital-marketing": ["Concept"],
  "tri-fold-brochure-art-exhibition": ["Concept"],
  "tri-fold-brochure-burger-menu": ["Concept"],
  "tri-fold-brochure-creative-business-agency": ["Concept"],
  "tri-fold-brochure-business-agency-navy-gold": ["Concept"],
  "tri-fold-brochure-gym-fitness-green": ["Concept"],
  "tri-fold-brochure-gym-fitness-red": ["Concept"],
  "tri-fold-brochure-japanese-restaurant-menu": ["Concept"],
  "tri-fold-brochure-school-admission": ["Concept"],
  // Motion graphics (self-promotion pieces)
  "merry-christmas-greeting-reel": ["Personal"],
  "want-a-designer-portfolio-intro": ["Personal"],
  "bitttudesigner-new-project-motion": ["Personal"],
  "hello-im-bittu-rai-intro": ["Personal"],
  // Website projects
  "wedding-invitation-website": ["Personal"],
};
/** All tags of one project, in display order. */
export const tagsOf = (p: Project): Tag[] => {
  const base: Tag[] = p.category === "web" ? ["Website", "Live site"] : p.category === "graphic" ? [GRAPHIC_TYPE[p.subcategory] ?? "Branding"] : [];
  const all = new Set<Tag>([...base, ...(PROJECT_EXTRA_TAGS[p.id] ?? [])]);
  return TAG_ORDER.filter((t) => all.has(t));
};
/** The label shown on every card: who the work was for. Only these tags count as a status. */
export const STATUS_TAGS = ["Client work", "Concept", "Personal", "Demo", "Practice"] as const;
const STATUS_LABEL: Record<(typeof STATUS_TAGS)[number], string> = { "Client work": "Client", Concept: "Concept", Personal: "Personal", Demo: "Demo", Practice: "Practice" };
/** "Client" / "Concept" / "Personal" / "Demo", or undefined when the project has no status tag yet. */
export const statusOf = (p: Project): string | undefined => {
  const t = tagsOf(p).find((x) => (STATUS_TAGS as readonly string[]).includes(x));
  return t ? STATUS_LABEL[t as (typeof STATUS_TAGS)[number]] : undefined;
};
/** Where a card's link goes, said up front (e.g. "View on Behance ↗"). Undefined when the project has no external link. */
export const outLabel = (p: Project): string | undefined =>
  !p.link ? undefined : /behance\.net/i.test(p.link) ? "View on Behance" : p.category === "web" ? "Visit live site" : `View on ${host(p.link)}`;

/** Tags used by at least one of the given projects, with counts (display order). */
export const tagCounts = (list: Project[]) =>
  TAG_ORDER.map((t) => ({ tag: t, count: list.filter((p) => tagsOf(p).includes(t)).length })).filter((x) => x.count > 0);
