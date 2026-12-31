import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqs, heroData, services } from "./data";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";

// Head tags and JSON-LD for /optic-fiber-splicing, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/optic-fiber-splicing";
const URL = canonicalUrl(PATH);
const TITLE = "Fiber Optic Splicing Dubai | Optical Fiber Cable Splicing | GS IT";
const DESCRIPTION =
  "GS IT fusion splices, terminates and tests optical fiber in Dubai. Low-loss joints in patch panels and enclosures, with loss results for every fiber and OTDR traces on request.";
const OG_TITLE = "Fiber Optic Splicing in Dubai | Low-Loss Joints, Tested and Recorded";
const OG_DESCRIPTION =
  "GS IT fusion splices, terminates and tests the fiber that links your floors, buildings and data rooms, so every link is proven before it goes live.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function fiberSplicingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(heroData);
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

// FAQPage built from the visible FAQ. The ProfessionalService block is printed by the shared layout.
export const fiberSplicingJsonLd = () => faqPageJsonLd(PATH, faqs);

// Service schema for /optic-fiber-splicing, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Our fiber services" cards.
export const fiberSplicingService = serviceSchema({
  path: "/optic-fiber-splicing",
  name: "Fiber Optic Splicing in Dubai",
  alternateName: "Fiber Splicing Services",
  serviceType: "Fiber Optic Splicing and Termination",
  category: "Structured Cabling Services",
  description:
    "GS IT fusion splices, terminates and tests the fiber that links floors, buildings and data rooms in Dubai, with loss measured on each fiber before handover.",
  audience: { audienceType: "Buildings, campuses, warehouses and data rooms" },
  catalog: {
    name: "Fiber Splicing Services",
    offers: offersFrom(services.services, (c) => c.title, (c) => c.description),
  },
});

export const fiberSplicingServiceJsonLd = () =>
  JSON.stringify(fiberSplicingService).replace(/</g, "\\u003c");
