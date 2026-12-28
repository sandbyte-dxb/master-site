import type { Metadata } from "next";
import type { SectionOf } from "@/app/components/ManagedIt/sections/pick";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { managedItServicesDubai as page } from "./data";

// SEO for /managed-it-services-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const PATH = `/${page.slug}`;
const PAGE_URL = `${SITE}${PATH}`; // og:url (unchanged)
const SCHEMA_URL = canonicalUrl(PATH); // canonical, schema url and @ids (live domain)

const TITLE = "Managed IT Services in Dubai | Fully Managed IT | GS IT";
const DESCRIPTION =
  "Managed IT services in Dubai from GS IT: 24/7 monitoring, managed security, cloud and a vCIO under one SLA. 14+ years in the UAE. Book a free assessment.";
const ROBOTS = "";

// Share image: follows the hero banner by itself (the phone photo, its real size and type, and the hero alt, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function managedItServicesDubaiMetadata(): Promise<Metadata> {
  const share = await bannerShareImage({
    mobbanner: page.hero.mobileImage.src,
    backgroundImage: page.hero.image.src,
    backgroundImageAlt: page.hero.image.alt,
  });
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
    alternates: { canonical: SCHEMA_URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: PAGE_URL,
      title: TITLE,
      description: DESCRIPTION,
      images: share ? [{ ...share, secureUrl: share.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: TITLE,
      description: DESCRIPTION,
      images: share ? [{ url: share.url, alt: share.alt }] : undefined,
    },
  };
}

// The visible FAQ section: the FAQPage questions and answers are built from it
const faq = page.sections.find((s): s is SectionOf<"faq"> => s.type === "faq");

// Schema: Service (text from the SEO handoff) and FAQPage. ProfessionalService comes from the shared layout;
// the Service points at it through the helper (businessRef).
const blocks: Record<string, unknown>[] = [
  // Hidden for now with every page's breadcrumb schema (schemaFilter)
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SCHEMA_URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "IT Services",
        item: canonicalUrl("/it-services-dubai"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Managed IT Services",
        item: SCHEMA_URL,
      },
    ],
  },
  // Service, built by the shared helper: url on the live domain, provider points at the shared ProfessionalService.
  // Offers: the visible "What's included" cards (section id "whats-included"), so editing those cards updates the schema too.
  serviceSchema({
    path: PATH,
    name: "Managed IT Services in Dubai",
    alternateName: "Fully Managed IT",
    serviceType: "Managed IT Services",
    category: "Managed IT Services",
    description:
      "GS IT provides managed IT services in Dubai and across the UAE, taking ownership of running your IT with 24/7 monitoring, managed security, Microsoft cloud, tested recovery and a dedicated vCIO, under one SLA and one fixed monthly fee.",
    audience: { audienceType: "Growing SMEs, enterprises and multi-location businesses in the UAE" },
    catalog: {
      name: "Managed IT Services",
      offers: offersFrom(sectionOfType(page.sections, "whats-included", "tagCards", PATH).items, (c) => c.title, (c) => c.description),
    },
  }),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SCHEMA_URL}#faq`,
    mainEntity: faqQuestions(faq?.items ?? []),
  },
];

/** The JSON-LD blocks as one array, printed by the page in a single script tag. */
export const managedItServicesDubaiJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
