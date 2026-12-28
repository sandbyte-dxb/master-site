import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data";

// Head tags and JSON-LD for /experience-center-av, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const data = fillPortfolio(rawData);
const PATH = "/experience-center-av";
const URL = canonicalUrl(PATH);
const TITLE = "Experience Center AV Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Experience center AV solutions in Dubai for showrooms, sales galleries and visitor centers, designed and supported by one team. Book a free site survey.";
const OG_TITLE = "Experience Center AV Design and Support in Dubai | GS IT";
const OG_DESCRIPTION =
  "Zoned AV, tour control and content, plus the cabling and network behind them, for showrooms, sales galleries and visitor centers in Dubai. Book a free site survey.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function experienceCentreMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(data.bannerData);
  const shareImage = banner && { ...banner, secureUrl: banner.url };
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc; serviceType and description from the 2026-12-27 SEO handoff (url on the live domain, provider points at the
// shared ProfessionalService). Offers: the visible system cards, grouped under their tab names; a card title is its two lines joined.
export const experienceCentreService = serviceSchema({
  path: PATH,
  name: "Experience Center AV Solutions in Dubai",
  alternateName: "Showroom and Experience Center AV",
  serviceType: [
    "Experience center AV design",
    "Experience center AV installation and integration",
    "Experience center tour and show control programming",
    "Experience center content production",
    "Experience center AV support and maintenance",
  ],
  category: "Audio Visual Services",
  description:
    "GS IT designs, programs and supports AV for showrooms, sales galleries, corporate experience centers and visitor centers in Dubai and across the UAE, with the cabling, network and security behind it delivered by one accountable team.",
  audience: { audienceType: "Showrooms, sales galleries, visitor centers and executive briefing centers" },
  catalog: {
    name: "Experience Center AV Solutions",
    groups: data.systemData.cardData.map((tab) => ({
      name: tab.label,
      offers: offersFrom(tab.cards, (c) => `${c.titleLine1} ${c.titleLine2}`, (c) => c.description),
    })),
  },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const experienceCentreJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(data.faqHeaderData.faqData),
      },
      experienceCentreService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
