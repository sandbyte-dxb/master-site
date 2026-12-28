import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

// Head tags and JSON-LD for /townhall-av-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.json.

const data = fillPortfolio(rawData);
const PATH = "/townhall-av-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Corporate Townhall AV Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Townhall AV solutions in Dubai with clear audio, cameras and internal streaming for in-hall and remote staff. Request a townhall site survey today.";
const OG_TITLE = "Townhall AV Design, Installation & Support in Dubai | GS IT";
const OG_DESCRIPTION =
  "Hybrid townhall AV for company all-hands: lectern and audience mics, camera presets, echo-free remote audio and internal streaming. Plan your townhall with GS IT.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function townhallMetadata(): Promise<Metadata> {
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

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (Service only, no OfferCatalog).
export const townhallService = serviceSchema({
  path: PATH,
  name: "Corporate Townhall AV Solutions in Dubai",
  alternateName: "Townhall AV",
  serviceType: "Townhall AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports townhall AV in Dubai, covering audio, displays, cameras and streaming that keep presenters audible, slides readable and remote participants engaged.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const townhallJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(data.faqHeaderData.faqData),
      },
      townhallService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
