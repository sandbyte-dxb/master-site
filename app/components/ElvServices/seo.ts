import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { ElvPage, Section } from "./types";
import { serviceSchema, offersFrom, sectionById } from "@/app/components/common/seo-schema/serviceSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags for an ELV & Surveillance page, from the handoff's <head>
export const elvMetadata = (page: ElvPage): Metadata => {
  const s = page.seo;
  const url = s.ogUrl ?? `${SITE}/${page.slug}`;
  const image = { url: `${SITE}${s.image}`, width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt, ...(s.imageType && { type: s.imageType }) };
  return {
    title: s.title,
    description: s.description,
    robots: siteRobots(s.robots),
    alternates: { canonical: canonicalUrl(url) },
    openGraph: { type: "website", siteName: "GS IT", locale: "en_US", url, title: s.ogTitle, description: s.ogDescription, images: [image] },
    twitter: { card: "summary_large_image", site: "@gsituae", title: s.twitterTitle, description: s.twitterDescription, images: [{ url: image.url, alt: image.alt }] },
  };
};

// The handoff's JSON-LD blocks; the FAQPage answers are rebuilt from the visible FAQ so the two always match
export const elvJsonLd = (page: ElvPage) => {
  const faq = page.sections.find((s) => s.type === "faq");
  const blocks = page.jsonLd.map((b) =>
    b["@type"] === "FAQPage" && faq?.type === "faq"
      ? {
          ...b,
          mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }
      : b,
  );
  const service = page.service && elvService(page, page.service);
  return JSON.stringify(service ? [...blocks, service] : blocks, schemaFilter).replace(/</g, "\\u003c");
};

// The visible cards of a section, in page order (groups are read one after another)
const sectionCards = (s: Section): { title: string; text: string }[] => {
  switch (s.type) {
    case "solutions":
      return s.groups.flatMap((g) => g.items);
    case "risks":
    case "coverage":
    case "features":
    case "industries":
    case "sites":
    case "steps":
    case "related":
      return s.items;
    default:
      return [];
  }
};

const elvService = (page: ElvPage, s: NonNullable<ElvPage["service"]>) => {
  const path = `/${page.slug}`;
  const { catalog, ...text } = s;
  return serviceSchema({
    ...text,
    path,
    ...(catalog && {
      catalog: {
        name: catalog.name,
        offers: offersFrom(sectionCards(sectionById(page.sections, catalog.fromSection, path)), (c) => c.title, (c) => c.text),
      },
    }),
  });
};
