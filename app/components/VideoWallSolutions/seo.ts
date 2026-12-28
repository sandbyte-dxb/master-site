import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /video-wall-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.
// Robots: none here, so the site-wide setting from the layout applies (siteRobots: noindex until go-live).

const PATH = "/video-wall-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Video Wall Solutions in Dubai | LED & LCD Walls | GS IT";
const DESCRIPTION =
  "Video wall solutions in Dubai and across the UAE, from fine-pitch LED to narrow-bezel LCD, installed and supported by one team. Book a free on-site assessment.";
const OG_TITLE = "LED and LCD Video Wall Installation in Dubai | GS IT";
const OG_DESCRIPTION =
  "Fine-pitch LED, narrow-bezel LCD and custom video walls, with the processing, control, cabling and support behind them, for rooms across the UAE. Talk to an AV specialist.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function videoWallMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(bannerData);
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

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at
// the shared ProfessionalService). Service only, as in the doc.
export const videoWallService = serviceSchema({
  path: PATH,
  name: "Video Wall Solutions in Dubai",
  alternateName: "Indoor and Outdoor Video Walls",
  serviceType: "Video Wall Installation",
  category: "Audio Visual Services",
  description:
    "GS IT delivers video wall solutions for indoor spaces and outdoor facades across the UAE, handling display sourcing, signal processing and full installation under a single contract.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const videoWallJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(faqHeaderData.faqData),
      },
      videoWallService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
