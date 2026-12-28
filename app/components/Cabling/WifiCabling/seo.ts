import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { wifiCablingData } from "./data";

// Head tags and JSON-LD for /wifi-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/wifi-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Wi-Fi Cabling in Dubai | Access Point Cabling | GS IT";
const DESCRIPTION =
  "GS IT installs Wi-Fi cabling in Dubai: access-point outlets, Cat6A copper links, PoE-ready pathways, network-room terminations and tested handover records.";
const OG_TITLE = "Wi-Fi Cabling in Dubai | Access Point Cabling by GS IT";
const OG_DESCRIPTION =
  "The wired side of wireless. GS IT plans and installs access-point cabling, PoE-ready pathways, network-room terminations and tested handover records across Dubai.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function wifiCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(wifiCablingData.hero);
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
export const wifiCablingJsonLd = () => faqPageJsonLd(PATH, wifiCablingData.faq.faqData);

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
export const wifiCablingService = serviceSchema({
  path: "/wifi-cabling",
  name: "Wi-Fi Cabling in Dubai",
  alternateName: "Access Point Cabling",
  serviceType: "Wi-Fi Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the wired connections behind business Wi-Fi in Dubai, covering access-point cable routes, copper links, PoE-ready network infrastructure and fiber uplinks where required.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const wifiCablingServiceJsonLd = () =>
  JSON.stringify(wifiCablingService).replace(/</g, "\\u003c");
