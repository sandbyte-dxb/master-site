import type { Metadata } from "next";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { canonicalUrl } from "@/app/components/common/site";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import type { BlogPost } from "./types";

// Head tags and JSON-LD for a blog post, built from its SEO file (seo/<slug>.seo.ts) and its visible content.
// Blogs are left out of the shared ProfessionalService schema (BUSINESS_SCHEMA_EXCLUDED), so author and publisher stay
// a plain Organization, as in the handoff and on the /blogs listing.

const ORG = { "@type": "Organization", name: "GS IT", url: "https://www.gs-it.ae" };

// Plain text for the schema from an FAQ answer that may hold a link
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

// Share image: the article photo, with its real size and type and its alt text
export async function blogPostMetadata(post: BlogPost): Promise<Metadata> {
  const { seo } = post;
  const url = canonicalUrl(seo.path);
  const image = await bannerShareImage({ backgroundImage: post.hero.src, backgroundImageAlt: post.hero.alt });
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "GS IT",
      url,
      title: seo.ogTitle,
      description: seo.ogDescription,
      publishedTime: seo.datePublished,
      modifiedTime: seo.dateModified,
      section: seo.articleSection,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: image ? [image] : undefined,
    },
  };
}

export function blogPostJsonLd(post: BlogPost) {
  const { seo } = post;
  const url = canonicalUrl(seo.path);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      articleSection: seo.articleSection,
      headline: seo.headline,
      description: seo.schemaDescription,
      mainEntityOfPage: url,
      image: canonicalUrl(post.hero.src),
      datePublished: seo.datePublished,
      dateModified: seo.dateModified,
      author: ORG,
      publisher: ORG,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blogs", item: canonicalUrl("/blogs") },
        { "@type": "ListItem", position: 3, name: post.category, item: canonicalUrl(`/blogs#${post.category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`) },
        { "@type": "ListItem", position: 4, name: seo.headline, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqQuestions(post.faq.items.map((f) => ({ question: f.question, answer: plain(f.answer) }))),
    },
  ];
}
