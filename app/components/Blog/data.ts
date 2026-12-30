import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

// Blog listing content. The SEO is in ./seo.ts. There is no Blog model in the database yet: the articles come from the static posts
// in ../BlogDetail (see ./articles.ts). The page only needs the BlogArticle shape.

export type BlogCategory =
  | "Managed IT"
  | "Cloud & AI"
  | "Cybersecurity"
  | "IT Infrastructure"
  | "Audio Visual"
  | "ELV & Surveillance";

export interface BlogArticle {
  title: string;
  excerpt?: string;
  image: string;
  imageAlt: string;
  featuredImage?: string; // larger photo for the featured card; defaults to image
  featuredImageAlt?: string; // its alt text; defaults to imageAlt
  category: BlogCategory;
  type?: string; // badge above the title; defaults to "Blog"
  date: string; // ISO date, e.g. "2026-01-26"
  href: string;
  featured?: boolean; // shown in the large card above the list; the first flagged article wins
}

const IMG = "/assets/images/blog";

export const headerData: SectionHeaderData = {
  tag: "GS IT Insights",
  heading: "Technology Perspectives \n for UAE Business Leaders",
  highlightLast: 6, // all six words in the brand blue, as in the design
  subhead: `GS IT shares practical guidance on the technology decisions businesses face, covering cloud, cybersecurity, IT infrastructure, audio-visual and ELV systems.`,
};

// Static text on the featured card. The article itself comes from `articles` below.
export const featuredData = {
  cta: "Read the article",
};

// "2026-01-26" -> "JAN 26, 2026". Parsed as UTC so the day can't shift with the visitor's timezone.
export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`)
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .toUpperCase();

export const listData = {
  heading: "Explore Articles",
  subhead: "Browse Articles by Service",
  filterLabel: "Solutions",
  searchPlaceholder: "Search articles, e.g. passkeys",
  emptyText: "No articles match that search yet. Try another word or a different service.",
};

export const categories: BlogCategory[] = [
  "Managed IT",
  "Cloud & AI",
  "Cybersecurity",
  "IT Infrastructure",
  "Audio Visual",
  "ELV & Surveillance",
];

// The articles themselves (one per blog post) are built in ./articles.ts from the posts in ../BlogDetail/posts.ts.
// They are kept out of this file because the client-side article list imports it.

export const ctaData = {
  tag: "Get in Touch",
  heading: "Have a Question \n We Haven't Covered?",
  description:
    "Ask our specialists about your setup and get clear advice on what to address first.",
  cta: "Talk to an expert",
  ctaHref: "/contact-it-services-dubai",
  image: `${IMG}/cta-expert.webp`,
  imageAlt: "Smiling man in a pinstripe suit talking on a mobile phone",
};
