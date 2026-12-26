// Service schema for /cctv-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { cctvCablingData } from "./data";

export const cctvCablingService = serviceSchema({
  path: "/cctv-cabling",
import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { cctvCablingData } from "./data";

// Head tags and JSON-LD for /cctv-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/cctv-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "CCTV Cabling Dubai | Camera Wiring to SIRA Standards | GS IT";
const DESCRIPTION =
  "GS IT plans, installs and tests CCTV cabling in Dubai to SIRA rules: solid-copper Cat6 runs, concealed routes, labelled terminations, PoE, UPS and fibre.";
const OG_TITLE = "CCTV Cabling in Dubai | Camera Wiring to SIRA Rules by GS IT";
const OG_DESCRIPTION =
  "Cameras get the attention, cables get inspected. GS IT plans, installs, labels and tests every camera run in Dubai, from the camera back to the CCTV rack.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function cctvCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(cctvCablingData.hero);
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
export const cctvCablingFaqJsonLd = () => faqPageJsonLd(PATH, cctvCablingData.faq.faqData);

// Service text from the "Service and OfferCatalog schema code - 25 Dec" doc; the offers follow the "What we provide" cards.
const service = serviceSchema({
  path: PATH,
  name: "CCTV Cabling in Dubai",
  alternateName: "CCTV Cabling Services",
  serviceType: "CCTV Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT plans, installs and tests the cabling behind business CCTV in Dubai, with solid-copper runs to every camera, concealed and labelled routes, PoE and UPS at the recorder and fibre for distant cameras.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "CCTV Cabling Services",
    offers: offersFrom(cctvCablingData.services.services, (c) => c.title, (c) => c.description),
  },
});
    offers: offersFrom(
      cctvCablingData.services.services,
      (c) => c.title,
      (c) => c.description,
    ),
  },
});

export const cctvCablingServiceJsonLd = () => JSON.stringify(service).replace(/</g, "\\u003c");
