import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

// Head tags and JSON-LD for /auditorium-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.json.

const data = fillPortfolio(rawData);
const PATH = "/auditorium-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Auditorium AV Solutions Dubai | Audio Visual Systems | GS IT";
const DESCRIPTION =
  "Auditorium AV solutions in Dubai covering sound, displays, cameras, streaming and stage control sized to your seating plan. Book an AV consultation with GS IT.";
const OG_TITLE = "Auditorium Sound, Display and Stage Control Systems in Dubai | GS IT";
const OG_DESCRIPTION =
  "Line array sound, delay speakers, LED or laser displays, PTZ cameras and one-touch control, designed from your seating plan by one UAE team. Book an AV consultation.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function auditoriumMetadata(): Promise<Metadata> {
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
export const auditoriumService = serviceSchema({
  path: PATH,
  name: "Auditorium AV Solutions in Dubai",
  alternateName: "Auditorium Audio Visual Solutions",
  serviceType: "Auditorium AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT provides auditorium AV solutions in Dubai, covering sound, displays, cameras, streaming and stage control matched to the venue's seating capacity and layout.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const auditoriumJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(data.faqHeaderData.faqData),
      },
      auditoriumService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
