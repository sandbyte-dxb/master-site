import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { villaCablingData } from "./data";

// Head tags and JSON-LD for /villa-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/villa-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Villa Cabling in Dubai | Home Network & TV Points | GS IT";
const DESCRIPTION =
  "GS IT cables Dubai villas from one tidy cabinet: data and TV points in every room, ceiling Wi-Fi, camera and gate runs, every point labeled and tested.";
const OG_TITLE = "Villa Cabling in Dubai | One Tidy Network for Every Room";
const OG_DESCRIPTION =
  "Strong Wi-Fi, TV and cameras in every room, with no cables on show. GS IT cables new villas before the walls close and lived-in villas room by room.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function villaCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(villaCablingData.hero);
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
export const villaCablingJsonLd = () => faqPageJsonLd(PATH, villaCablingData.faq.faqData);

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
export const villaCablingService = serviceSchema({
  path: "/villa-cabling",
  name: "Villa Cabling in Dubai",
  alternateName: "Home Network Cabling",
  serviceType: "Villa and Home Network Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT cables home networks in Dubai villas from one tidy cabinet to every room, every floor and the gate outside, in new villas and lived-in homes.",
  audience: { type: "Audience", audienceType: "Villa owners and residents" },
});

export const villaCablingServiceJsonLd = () =>
  JSON.stringify(villaCablingService).replace(/</g, "\\u003c");
