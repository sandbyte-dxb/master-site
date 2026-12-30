import type { BlogCategory } from "@/app/components/Blog/data";

// One blog post. Content (data/<slug>.ts) and SEO (seo/<slug>.seo.ts) are kept in separate files and joined in posts.ts.
// Fields holding HTML (answer.html, takeaways.items, leadNote, body, faq answers, sources) are trusted handoff
// content, rendered as HTML and styled by BlogDetail.module.css.

export interface BlogImage {
  src: string;
  width: number;
  height: number;
  alt?: string; // what the photo shows; read by the /blogs listing (cards and featured article)
}

export interface BlogPostContent {
  slug: string; // the address after /blogs/
  category: BlogCategory;
  title: [string, string]; // heading in two lines; the second line is in the brand blue
  longTitle?: boolean; // a slightly smaller heading for long titles
  hero: BlogImage & { alt: string; position: string }; // position: object-position where the photo is cropped (phones)
  card: BlogImage; // "Keep Reading" card photo
  listing: BlogImage; // card photo on the /blogs listing page
  dek: string; // summary under the heading
  date: string; // ISO date the article was reviewed, e.g. "2026-12-11"
  readTime: string; // e.g. "5 min"
  author: string;
  answer: { heading: string; html: string };
  leadNote?: string; // optional note box under the short answer (HTML)
  takeaways: { heading: string; items: string[] };
  body: string; // the article, from the first section heading to the FAQ (HTML)
  faq: { tag: string; heading: string; id: string; items: { question: string; answer: string }[] }; // answer: HTML
  sources?: { heading: string; items: string[] }; // "Sources checked" links (HTML)
  toc: { id: string; label: string }[]; // "In this article": ids of the headings in body (and the FAQ)
  service: { kicker: string; heading: string; text: string; cta: { text: string; href: string } };
  cta: { heading: string; text: string; buttons: { text: string; href: string; variant: "white" | "line" }[] };
  keepReading: string[]; // slugs of three other posts
}

export interface BlogPostSeo {
  title: string; // meta title
  description: string; // meta description
  ogTitle: string;
  ogDescription: string;
  path: string; // e.g. "/blogs/new-office-it-setup-checklist"
  headline: string; // BlogPosting schema
  schemaDescription: string;
  datePublished: string;
  dateModified: string;
  articleSection: string;
}

export type BlogPost = BlogPostContent & { seo: BlogPostSeo };
