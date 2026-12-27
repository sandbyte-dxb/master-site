import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data";

// Head tags and JSON-LD for /ballroom-av-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const data = fillPortfolio(rawData);
const PATH = "/ballroom-av-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Ballroom AV Solutions Dubai | Audio Video Systems | GS IT";
const DESCRIPTION =
  "Ballroom AV solutions in Dubai from GS IT cover LED screens, projection, zoned speech audio and air-wall room combining for galas. Request a site survey.";
const OG_TITLE = "Ballroom AV Design & Integration for Dubai Venues | GS IT";
const OG_DESCRIPTION =
  "LED walls, projection, zoned audio and one-touch event presets for Dubai ballrooms, planned around your hall and air walls. Request a site survey.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function ballroomMetadata(): Promise<Metadata> {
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
const ballroomService = serviceSchema({
  path: PATH,
  name: "Ballroom AV Solutions in Dubai",
  alternateName: "Ballroom Audio Visual Systems",
  serviceType: "Ballroom AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT delivers ballroom AV solutions in Dubai, covering LED screens, projection, zoned audio and room combining for galas, banquets and formal events.",
  audience: { audienceType: "Ballroom and event venues" },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const ballroomJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(data.faqHeaderData.faqData),
      },
      ballroomService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
