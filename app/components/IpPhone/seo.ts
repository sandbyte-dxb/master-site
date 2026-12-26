import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerData, faqHeaderData } from "./data";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// Head tags and JSON-LD for /ip-telephone-solutions-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/ip-telephone-solutions-dubai";
const URL = canonicalUrl(PATH);
const TITLE = "IP Telephone Systems Dubai | IP Phone Installation | GS IT";
const DESCRIPTION =
  "GS IT installs IP phone systems in Dubai: IP handsets, cloud or on-premise IP PBX, IVR, call routing and number porting, with remote support after handover.";
const OG_TITLE = "IP Phone Solutions in Dubai | Stay Connected, Work Without Limits";
const OG_DESCRIPTION =
  "From IP handsets to cloud or on-premise IP PBX, IVR and number porting, GS IT sets up business phone systems that grow with your team across Dubai and the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function ipTelephoneMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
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
export const ipTelephoneJsonLd = () => faqPageJsonLd(PATH, faqHeaderData.faqData);

// Service schema for /ip-telephone-solutions-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
export const ipTelephoneService = serviceSchema({
  path: "/ip-telephone-solutions-dubai",
  name: "IP Phone Solutions in Dubai",
  alternateName: "IP Telephony Solutions",
  serviceType: "IP Telephony",
  category: "Business Communication Services",
  description:
    "GS IT supplies and installs IP phone systems and IP telephony solutions for businesses in Dubai and across the UAE, from small offices to enterprises.",
  audience: { audienceType: "Small offices and enterprises" },
});

export const ipTelephoneServiceJsonLd = () => JSON.stringify(ipTelephoneService).replace(/</g, "\\u003c");
