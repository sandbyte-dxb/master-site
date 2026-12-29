import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, WifiServicesData } from "./data";

// Head tags and JSON-LD for /projection-mapping, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.
// Robots: none here, so the site-wide setting from the layout applies (siteRobots: noindex until go-live).

const PATH = "/projection-mapping";
const URL = canonicalUrl(PATH);
const TITLE = "Projection Mapping Dubai | Facade & 3D Mapping | GS IT";
const DESCRIPTION =
  "Projection mapping in Dubai for building facades, exhibition halls and venues, with site surveys, edge blending and synced playback. Book a site survey.";
const OG_TITLE = "Projection Mapping Services in Dubai and the UAE | GS IT";
const OG_DESCRIPTION =
  "Facade, object and interior projection mapping planned from a site survey, lens calculations and bench-tested media servers. Talk to our display engineers.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function projectionMappingMetadata(): Promise<Metadata> {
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
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at
// the shared ProfessionalService). Offers: the visible "Projection Mapping Services for Buildings, Rooms & Objects" cards.
export const projectionMappingService = serviceSchema({
  path: PATH,
  name: "Projection Mapping Services in Dubai",
  alternateName: "Projection Mapping Solutions",
  serviceType: "Projection Mapping",
  category: "Audio Visual Services",
  description:
    "GS IT deploys projection mapping across the UAE for architectural facades and indoor environments, using frame-synced projection, specialized optics and media control.",
  audience: { audienceType: "Hotels, exhibition halls, malls, museums, events and corporate venues" },
  catalog: {
    name: "Projection Mapping Services",
    offers: offersFrom(WifiServicesData.items, (c) => c.title, (c) => c.description),
  },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const projectionMappingJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(faqHeaderData.faqData),
      },
      projectionMappingService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
