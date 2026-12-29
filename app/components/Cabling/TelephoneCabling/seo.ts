import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { telephoneCablingData } from "./data";

// Head tags and JSON-LD for /telephonic-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/telephonic-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Telephone Cabling Services in Dubai | Telephonic Cabling | GS IT";
const DESCRIPTION =
  "Telephone cabling in Dubai. GS IT runs Cat6 to every desk and meeting room, fits the PoE switch and voice frame, and hands over a tested extension map.";
const OG_TITLE = "Telephone Cabling in Dubai | Every Extension Wired and Mapped";
// US spelling "analog", as SEO sheet row 156 asks (it replaces the earlier handoff's British spelling); same as the visible page
const OG_DESCRIPTION =
  "Cat6 to every desk and meeting room, the PoE switch and UPS that keep phones powered, the voice frame for analog lines, and a tested extension map at handover.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function telephoneCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(telephoneCablingData.hero);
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
export const telephoneCablingJsonLd = () => faqPageJsonLd(PATH, telephoneCablingData.faq.faqData);

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "What we provide" service cards.
export const telephoneCablingService = serviceSchema({
  path: "/telephonic-cabling",
  name: "Telephone Cabling in Dubai",
  alternateName: "Telephone Cabling Services",
  serviceType: "Telephone Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the cabling behind business phones in Dubai, covering Cat6 runs to desks and meeting rooms, PoE and UPS power, the voice frame and analog lines.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Telephone Cabling Services",
    offers: offersFrom(telephoneCablingData.services.services, (c) => c.title, (c) => c.description),
  },
});

export const telephoneCablingServiceJsonLd = () =>
  JSON.stringify(telephoneCablingService).replace(/</g, "\\u003c");
