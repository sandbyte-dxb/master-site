import type { Metadata } from "next";
import { CANONICAL_SITE as LIVE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { faqs, heroData, services } from "./data";

// Head tags and JSON-LD for /cable-rearrangement-issue-fixing-and-maintenance, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const SLUG = "cable-rearrangement-issue-fixing-and-maintenance";
const PAGE_URL = canonicalUrl(`/${SLUG}`); // og:url and schema addresses on the live domain, same as the canonical
const TITLE = "Cable Rearrangement, Repair & Maintenance in Dubai | GS IT";
const DESCRIPTION =
  "Cable rearrangement, repair and maintenance in Dubai. GS IT traces, tests, relabels and fixes copper and fiber cabling, whoever installed it. Get a quote!";
const OG_TITLE = "Cable Rearrangement, Repair and Maintenance in Dubai | GS IT";
const OG_DESCRIPTION =
  "Untidy racks organized, faulty copper and fiber links fixed, and port records you can trust. GS IT works on cabling installed by anyone, while your office keeps working.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function cableRearrangementMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(heroData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: PAGE_URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage
        ? [{ ...shareImage, secureUrl: shareImage.url }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage
        ? [{ url: shareImage.url, alt: shareImage.alt }]
        : undefined,
    },
  };
}

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible service cards.
export const cableRearrangementService = serviceSchema({
  path: "/cable-rearrangement-issue-fixing-and-maintenance",
  name: "Cable Rearrangement, Repair and Maintenance in Dubai",
  alternateName: "Cabling Repair and Maintenance",
  serviceType: "Cable Rearrangement and Repair",
  category: "IT Infrastructure Services",
  description:
    "GS IT rearranges, repairs and maintains existing copper and fiber cabling in Dubai, in racks, comms rooms and ceilings, whoever installed it, with tracing, testing and relabeling.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Cable Rearrangement and Repair Services",
    offers: offersFrom(services, (c) => c.title, (c) => c.description),
  },
});

// Schema from the SEO handoff: FAQPage (answers from the visible FAQ), BreadcrumbList (hidden site-wide) and the Service.
// The ProfessionalService block is printed by the shared layout.
const jsonLd = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: [], // filled from the visible FAQ
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${LIVE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Structured Cabling",
          item: `${LIVE}/structured-cabling-company`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Cable Rearrangement, Repair and Maintenance in Dubai",
          item: PAGE_URL,
        },
      ],
    },
    cableRearrangementService,
  ],
  faqs,
);

export const cableRearrangementJsonLd = () =>
  JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c");
