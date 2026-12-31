import type { Metadata } from "next";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerData } from "@/app/components/home/data";

// Head tags and JSON-LD parts that /legal, /privacy-policy and /terms-of-use have in common.
// Each page's own titles, descriptions and schema values are in its own file in this folder.

export interface LegalSeo {
  path: string;
  title: string;
  description: string;
  shareDescription: string; // og:description and twitter:description
}

// The legal pages have no banner: they share the home page's banner image, like the home page itself
export async function legalMetadata({ path, title, description, shareDescription }: LegalSeo): Promise<Metadata> {
  const image = await bannerShareImage({
    backgroundImage: bannerData.backgroundImage,
    backgroundImageAlt: bannerData.backgroundImageAlt,
  });
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl(path) },
    robots: siteRobots(undefined),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: canonicalUrl(path),
      title,
      description: shareDescription,
      images: image && [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shareDescription,
      images: image && [{ url: image.url, alt: image.alt }],
    },
  };
}

interface LegalPageSchema {
  type: "WebPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
  dateModified: string;
  breadcrumb: string; // label of the page in the breadcrumb
  hasPart?: { name: string; path: string }[];
}

// The publisher points at the GS IT ProfessionalService block printed by the shared layout
export function legalJsonLd({ type, path, name, description, dateModified, breadcrumb, hasPart }: LegalPageSchema) {
  const url = canonicalUrl(path);
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": type,
      "@id": url,
      url,
      name,
      description,
      inLanguage: "en-US",
      dateModified,
      publisher: businessRef,
      hasPart: hasPart?.map((p) => ({ "@type": "WebPage", name: p.name, url: canonicalUrl(p.path) })),
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: breadcrumb, item: url },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
