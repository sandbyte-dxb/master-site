import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { warehouseCablingData } from "./data";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// Head tags and JSON-LD for /warehouse-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/warehouse-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Warehouse Cabling in Dubai | Warehouse Wiring | GS IT";
const DESCRIPTION =
  "GS IT plans and installs warehouse cabling in Dubai for Wi-Fi, scanners, dock readers, CCTV and cold rooms, zone by zone, while your site keeps running.";
const OG_TITLE = "Warehouse Cabling in Dubai | Every Aisle, Dock Door and Cold Room";
const OG_DESCRIPTION =
  "Zone-by-zone cabling for warehouses and distribution centers in Dubai: Wi-Fi above the aisles, dock readers, scanners, CCTV and cold rooms, installed while you keep operating.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function warehouseCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(warehouseCablingData.hero.bannerData);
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
export const warehouseCablingJsonLd = () => faqPageJsonLd(PATH, warehouseCablingData.faq.faqData);

// Service schema for /warehouse-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
export const warehouseCablingService = serviceSchema({
  path: "/warehouse-cabling",
  name: "Warehouse Cabling in Dubai",
  alternateName: "Warehouse Network Cabling",
  serviceType: "Warehouse Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT cables warehouses and distribution centers in Dubai for Wi-Fi, scanners, dock readers, cameras and sensors, planned around racking, roof height and live operations.",
  audience: { audienceType: "Warehouses and distribution centers" },
});

export const warehouseCablingServiceJsonLd = () =>
  JSON.stringify(warehouseCablingService).replace(/</g, "\\u003c");
