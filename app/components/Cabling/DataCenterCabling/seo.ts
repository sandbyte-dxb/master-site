import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { dataCenterCablingData } from "./data";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// Head tags and JSON-LD for /data-center-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/data-center-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Data Center Cabling & Wiring Company in Dubai | GS IT";
const DESCRIPTION =
  "GS IT installs data center cabling in Dubai: fiber and copper links between racks, patch panels, overhead trays and labeled port maps, tested and recorded.";
const OG_TITLE = "Data Center Cabling in Dubai | Every Port Named, Every Link Mapped";
const OG_DESCRIPTION =
  "Fiber and copper between your racks, kept clear of the cooling and labeled end to end. Live rooms re-cabled in your own change windows.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function dataCenterCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(dataCenterCablingData.hero.bannerData);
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
export const dataCenterCablingJsonLd = () => faqPageJsonLd(PATH, dataCenterCablingData.faq.faqData);

// Service schema for /data-center-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
export const dataCenterCablingService = serviceSchema({
  path: "/data-center-cabling",
  name: "Data Center Cabling in Dubai",
  alternateName: "Data Center Fiber and Copper Cabling",
  serviceType: "Data Center Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the fiber and copper links between racks in Dubai data centers, keeps them clear of the cooling and labels every port, working in agreed time windows in live rooms.",
  audience: { audienceType: "Businesses with data centers and server rooms" },
});

export const dataCenterCablingServiceJsonLd = () =>
  JSON.stringify(dataCenterCablingService).replace(/</g, "\\u003c");
