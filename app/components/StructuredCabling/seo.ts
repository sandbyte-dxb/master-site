import type { Metadata } from "next";
import { CANONICAL_SITE, canonicalUrl } from "../common/site";
import { bannerShareImage } from "../common/bannerShareImage";
import { schemaFilter } from "../common/schemaFilter";
import { withVisibleFaq } from "../common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, servicesProvideData } from "./data";

// Head tags and JSON-LD for /structured-cabling-company (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/structured-cabling-company";
// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}${PATH}`;

const TITLE = "Structured Cabling Company in Dubai | Cabling Solutions | GS IT";
const DESCRIPTION =
  "Looking for a structured cabling company in Dubai? GS IT provides network cabling design, installation, testing and maintenance for businesses. Get a quote.";
const SOCIAL = {
  siteName: "GS IT",
  title: "Structured Cabling in Dubai: Tested Cat6A & Fiber | GS IT",
  description:
    "Certification-tested Cat6, Cat6A and fiber optic cabling for UAE offices, warehouses and commercial spaces. Tested link by link. Documented port by port.",
};

// Share image: follows the banner by itself (the mobile banner, its real size and type, the banner alt)
export async function structuredCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  return {
    alternates: { canonical: canonicalUrl(PATH) },
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
      type: "website",
      siteName: SOCIAL.siteName,
      locale: "en_US",
      title: SOCIAL.title,
      description: SOCIAL.description,
      url: URL,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: SOCIAL.title,
      description: SOCIAL.description,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// The page's own schema. ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
const blocks: Record<string, unknown>[] = [
  // FAQPage: its questions and answers are filled from the visible FAQ by withVisibleFaq below
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  // Offers: the visible "Complete Structured Cabling Services" cards
  serviceSchema({
    path: PATH,
    name: "Structured Cabling Services in Dubai",
    alternateName: "Network Cabling Services",
    serviceType: "Structured Cabling",
    category: "IT Infrastructure Services",
    description:
      "GS IT provides structured cabling in Dubai and across the UAE, covering the design, installation, testing and documentation of Cat6, Cat6A and fiber optic network infrastructure for offices, warehouses and commercial spaces.",
    audience: { audienceType: "Offices, warehouses and commercial facilities" },
    catalog: {
      name: "Structured Cabling Services",
      offers: offersFrom(servicesProvideData.items, (c) => c.title, (c) => c.text),
    },
  }),
];

// One script with every block; schemaFilter leaves out the hidden BreadcrumbList, "<" is escaped for the inline script
export const structuredCablingJsonLd = () =>
  JSON.stringify(withVisibleFaq(blocks, faqHeaderData.faqData), schemaFilter).replace(/</g, "\\u003c");
